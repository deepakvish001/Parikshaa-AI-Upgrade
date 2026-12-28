## Samasya

**Table ki conditional entropy aur sabse achha error nikalo, aur wo range bhi jo same K aur entropy ke saath sabse achhe errors ki ho sakti hai.**

```text
Input   Output
2       0.4056391 0.1250000 0.0809846 0.2028195
2 2     0.7500000 0.2500000 0.1472032 0.3750000
3 0
1 4
3 3
2 0 1
0 2 1
0 0 2
```

Case 2 mein sirf teesri opening mein shak hai, aadhi games ke liye: 1.5 bits guna 0.5 yaani 0.75, aur unmein aadhe guess galat, 0.25.

## Samasya samjho

- Sabse achha niyam har opening ke liye sabse likely member leta hai, isliye `err` 1 minus column maxima ka sum hai.
- Shares opening (column) ke andar lete hain, member ke andar nahi.
- `low` aur `high` sirf `K` aur `H` par depend karte hain.

> **Note:** Ye training se pehle data ki jaanch hai. Features 4 classes ke baare mein 1.2 bits ka shak chhodein, to koi network 1.2 bits ke `low` se neeche nahi ja sakta, chahe kitna bada ho.

## Hal tak pahuncho

### Example 1: ek bit, teen members

H = 1, K = 3. Do members aadhe aadhe hon to err 0.5 hai, aur yahi `high` hai. `low` ke liye h(e) + e = 1 solve karo: e = 0.2 par 0.922, e = 0.23 par 1.008, aur root 0.227 ke paas hai.

**Kyun ye example?** Wahi ek bit ka shak sau mein 23 galat guess bhi de sakta hai aur 50 bhi.

### Brute force

Is H wale bahut saare random tables try karo aur errors likho. Kinaare sirf mote taur par milte hain, kyunki wo bahut khaas tables par aate hain.

### Optimal

`e` error wali ek opening lo. Uski entropy sabse badi tab hai jab galat hissa baaki K - 1 members mein barabar bate: h(e) + e log2(K - 1). Ye curve concave hai, isliye openings ka average uske neeche rehta hai, aur `low` uski root hai. Entropy sabse chhoti tab hai jab zyada se zyada members sabse bada chance share karein. Average lene se corners ke beech ke ubhaar kat jaate hain, corner wahan hai jahan `m` members barabar hain, aur padosiyon ke beech seedhi rassi bachti hai. `high` usi line se padha jaata hai.

## Code likho

Input padho, `error_facts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K R) hai aur extra space O(K R) hai.

Aam galti: Bahut classes hone par bhi `high` ke liye H / 2 lena. Ye ek bit tak sahi hai; do bits par 0.75 milta hai, 1 nahi.

**Ek case solve karo, phir poocho ki average lene se kya aur mil sakta hai.**
