## Samasya

**Hume ek game ke scores usi kram me milte hain jisme sabne khela. Kabir ka score box 0 me hai. Function `countBeatsFirst(a)` ke andar hume ginna hai ki baad ke kitne scores uske score se strictly bade hain.**

```text
Input                Output
7                    3
42 38 51 42 60 45 39
```

Kabir ne `42` banaye. Baad me `51`, `60` aur `45`, `42` se bade hain. Doosra `42` sirf tie hai, isliye jawab `3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ek jawab loop, comparison ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai aur phir `n` **scores**, usi kram me jisme players ne khela.
- **Pehla score**, `a[0]`, wo hai jise beat karna hai. Ye poore walk me same rehta hai.
- Hum sirf box 0 ke **baad** wale scores ginte hain. Kabir khud ko beat nahi karta.
- "Beat" ka matlab hai **strictly bada**. Tie nahi ginta. Ye zaroori hai.
- Hume ek **number lautana** hai, yaani count. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countBeatsFirst(const vector<int>& a) {
    int first = a[0];
    int count = 0;
    // walk the later scores and count the winners
    return count;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array), bahar kya aata hai (ek count), aur kaunse do variables chahiye.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 score hota hai, isliye `a[0]` hamesha hota hai.
- Kitni lambi ho sakti hai? **10^5 scores tak.**
- Kya do scores barabar ho sakte hain? **Haan**. Tie ho sakte hain, aur tie nahi ginte.
- Kya list sorted hai? **Nahi**.

### Scores ke baare me sawaal

- Score kitna bada hai? **0 se 10^9 tak.** Ye 32-bit `int` me aa jaata hai, aur hum scores jodte nahi, isliye `int` kaafi hai.
- Kya score 0 ho sakta hai? **Haan**. Agar Kabir ka score 0 hai, to har positive score use beat karta hai.

### Output ke baare me sawaal

- Sabse chhota jawab kya hai? **0**: kisi ne Kabir ko beat nahi kiya, ya wo akela khela.
- Sabse bada jawab kya hai? **n - 1**: baaki har player ne use beat kiya.

> **Note:** Ye sawaal chhote lagte hain, par har ek zaroori hai. "Kya tie ginta hai?" hi tay karta hai ki `>` lena hai ya `>=`, aur wahi ek character poori samasya hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
42 38 51 42 60 45 39   ->  3
```

**Kyun ye example?** Isme jeetne wale, haarne wale aur pehle score se ek tie, sab hain. Scores upar-neeche bhi jaate hain, to "pehle se bada" aur "pichhle se bada" ka fark dikh jaata hai.

```text
5                      ->  0
```

**Kyun ye example?** Kabir akela hai. Baad me koi score nahi, isliye loop ek baar bhi nahi chalna chahiye, aur jawab `0` hai.

```text
50 10 20 30 40 49      ->  0
```

**Kyun ye example?** `10` ke baad har score pichhle se bada hai, par koi bhi `50` tak nahi pahunchta. Galat box se compare karne wala loop yahan chaar rises gin lega.

Hand run ke liye hum pehla example lenge. Saat scores har case dikhane ke liye kaafi hain, aur itne chhote hain ki dimaag me aa jaayein.

Kuch observations:

- Jise beat karna hai wo score **kabhi nahi badalta**. Use ek baar variable `first` me padh sakte hain.
- Har baad wale score ke liye **ek sawaal**: kya ye `first` se bada hai? Ye lesson ka counting pattern hai: ek counter jo `0` se shuru hota hai aur test pass hone par `1` badhta hai.
- Box 0 ko **chhodna** hai, isliye loop `i = 1` se shuru hota hai.

### Brute force

Sabse seedha idea: saare jeetne walon ki ek list banao, phir list gino.

```python
winners = [s for s in scores[1:] if s > scores[0]]
print(len(winners))
```

Ye sahi hai aur tez bhi. Par ye sirf length poochhne ke liye ek poori nayi list banata hai. Hume sirf number chahiye, isliye ek counter kaafi hai.

### Optimal

Hum `first = a[0]` aur `count = 0` rakhte hain. Phir `i` ko `1` se `n - 1` tak chalate hain. Agar `a[i] > first`, to `count` me `1` jodte hain.

```python
def count_beats_first(a):
    first = a[0]
    count = 0
    for i in range(1, len(a)):
        if a[i] > first:
            count += 1
    return count
```

Chalo `42 38 51 42 60 45 39` par haath se chalate hain, index 0 se shuru karke:

- `i = 0` Kabir hai. Hum ise sirf padhte hain: `first = 42`, `count = 0`.
- `i = 1`: `38 > 42`? Nahi. `count = 0`.
- `i = 2`: `51 > 42`? Haan. `count = 1`.
- `i = 3`: `42 > 42`? Nahi, ye tie hai. `count = 1`.
- `i = 4`: `60 > 42`? Haan. `count = 2`.
- `i = 5`: `45 > 42`? Haan. `count = 3`.
- `i = 6`: `39 > 42`? Nahi. `count = 3`.

Jawab `3` hai, expected output jaisa hi.

Ek galat raasta jo dekhna chahiye: `a[i] > a[i - 1]` likhne ka mann karta hai, kyunki kai array problems me padosi compare hote hain. Hamare example par ye `51` (`38` ke baad) aur `60` (`42` ke baad) ginta hai aur `2` print karta hai. `50 10 20 30 40 49` par ye `4` print karta hai, jabki kisi ne `50` ko beat nahi kiya. Ek aur fisalna hai loop ko `0` se `>=` ke saath shuru karna: tab `a[0] >= a[0]` sach hai aur Kabir khud ko gin leta hai, aur tie wala `42` bhi ginta hai, to hum `5` print karte hain. **Seekh: zor se bolo ki har comparison kisse ho raha hai. Yahan hamesha `first` se, kabhi padosi se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `first` loop se pehle **ek baar** padha gaya? Haan.
- Kya loop `i = 1` se shuru hota hai, taaki Kabir chhoot jaaye? Haan.
- Kya test strict hai, `>`, taaki tie na gine? Haan.
- Ek score par kya loop zero baar chalta hai aur `0` lautata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: kaunsa box `first` se compare hota hai, aur count kab badhta hai.

[[visual:count-beats-first-dry-run]]

### Time complexity kya hai?

Loop har baad wale score ko ek baar dekhta hai aur ek comparison karta hai, isliye Time complexity `O(n)` hai. Har score padhna to padega hi, isliye isse behtar nahi ho sakta.

### Space complexity kya hai?

`O(1)` extra: do variables, `first` aur `count`. Brute force ne jeetne walon ki list ke liye `O(n)` extra liya tha.

### Dilchasp observations

- `a[0]` ko `first` me copy karne se fixed value ko ek **naam** mil jaata hai. Phir code sawaal jaisa padhta hai: "kya ye score pehle wale se bada hai?"
- `>` aur `>=` me ek character ka fark hai, par yahan ye har tie par jawab badal deta hai.
- `a[0]` se compare karna aur `a[i - 1]` se compare karna do alag sawaal hain. Dono aam hain, isliye statement do baar padho.

### Aam galtiyan

- `>=` lena, jo tie ko jeet gin leta hai.
- Loop `0` se shuru karna, jo Kabir ko khud se compare karke gin leta hai.
- Pehle score ki jagah pichhle score, `a[i - 1]`, se compare karna.

### Hamare tests kaunse edge cases jaanchte hain

Sirf ek player, tie wale do players, har score barabar, girte scores, badhte scores jo pehle tak kabhi nahi pahunchte, pehla score `0`, pehla score `1000000000`, aur `75000` scores ki lambi lists jahan baad ka har player jeetta hai.

### Interview follow-ups

- "Un players ko gino jinhone Kabir se **kam** kiya." Test ulta karo: `a[i] < first`.
- "Gino kitne players ne **apne se pehle sabko** beat kiya." Ab beat karne wali value badalti hai: ab tak ka best score rakho aur har player ke baad use update karo.

**Reflection naye idea ko purane se jodta hai: counting 1s ka sum hai, aur yahan naya hissa sirf ye chunna hai ki compare kisse karna hai.**
