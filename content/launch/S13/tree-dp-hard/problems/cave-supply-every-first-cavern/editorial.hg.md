## Samasya

**Har start ke liye wo sabse pehla minute nikalo jab tak har cavern me saamaan pahunch sakta hai.**

```text
Input   Output
4       10
1 2 1   9
1 1 5   16
2 3 4   16
```

Cavern 1 se cavern 2 ki sledge pehle jaati hai, kyunki uske baad 8 minute ka kaam bacha hai. Tab aakhri saamaan minute 10 par pahunchta hai.

## Samasya samjho

- Crew ek baar me ek sledge load karti hai, par rides saath-saath chalti hain.
- Har start ke apne best kram hote hain.

> **Note:** Sledge ka rest matlab uski ride plus uske aage ka saara kaam.

## Hal tak pahuncho

### Example 1: ek sledge hatana

Ek crew ki teen sledges (load, rest) hain: (5, 9), (1, 6), (2, 4). Wo 14, 12 aur 12 par khatam hoti hain, to time 14 hai. Pehli ko hata do to baaki 7 aur 7 par khatam hoti hain. Time 14 se 7 ho jaata hai.

**Kyun ye example?** 14 me se kuch ghata kar 7 nahi milta. Ise baaki sledges tay karti hain, aur wo khisak chuki hain.

### Brute force

Har start ke liye har cavern par har kram aazmao. Ek cavern par 12 passages hon to 479 million kram hain.

### Optimal

Agar chhote rest wali sledge bade rest wali se theek pehle load hoti hai, to unhe badalne se kabhi nuksaan nahi hota. Isliye rest ke hisaab se bade se chhota load karo. Pehle ye time cavern 1 se neeche ki taraf nikalo. Phir har cavern par uske saare neighbours ko saath sort karo, cavern 1 wali taraf ko bhi. Jagah i wale neighbour ke bina time in dono me bada hai: i se pehle ka prefix maximum, aur i ke baad ka suffix maximum minus `s_i`. Yahi value us neighbour ko bhejo.

## Code likho

Input padho, `finishTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cave-supply-every-first-cavern-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: suffix maximum ko waise hi lagana. Khaali jagah ke baad ki sledges `s_i` minute pehle load hoti hain.

**Jab child ko ghataya na ja sake, to uske pehle ka aur uske baad ka hissa jodo.**
