## Samasya

**Har line ko uske cited notes se parkho, use back karne wala sabse chhota set dhoondho, aur citations ko score do.**

```text
Input         Output
1             1 1 0
6 4 3 80      0 2 0 2
5 3 2 0 4 1   0 -1
2 0 1         0.250000 0.333333
2 1 2
1 4
2 0 2
4 0 1 2 1
2 0 1
3 1 4 0
2 1 2
2 3 5
0
```

Line 0 ko apne weight 10 mein se 8 chahiye aur note 0 theek 8 laata hai. Word 1 line mein do baar hai par ek baar ginta hai.

## Samasya samjho

- Back karna notes ke union se tay hota hai, sum se kabhi nahi.
- Sabse chhota set saare notes mein se chuna jaata hai, sirf cited mein se nahi.
- Ek hi note ki do copies dono bekaar hain agar koi akeli kaafi nahi.

> **Note:** Whole numbers compare karo, `100 · covered` ko `need · weight` se. Bhaag karne se line apni hi hadd se zara neeche gir sakti hai.

## Hal tak pahuncho

### Example 1: greedy ka jaal

Words a, b, c, d ka weight 5, 5, 4, 4 hai aur sab chahiye. Note 0 mein a aur b hain, kul 10; note 1 mein a aur c; note 2 mein b aur d. Sabse bhaari pehle lene par note 0 aur phir baaki dono: teen notes. Notes 1 aur 2 akele sab cover karte hain.

**Kyun ye example?** Sabse achha pehla kadam sabse achhe set ka hissa nahi hai.

### Brute force

Sets ko size ke kram mein dekho aur har union word dar word banao. 14 notes, 40 words aur 60 lines par ye 500 million steps tak jaata hai.

### Optimal

14 notes ke sirf 16,384 sets hain. Unhe 0 aur 1 ki rows ki tarah likho, pehle size aur phir ids ki list se sort karke. Notes ki rows ke saath product ginta hai ki har word kitni baar cover hua; 0 se upar matlab covered. Weights ke saath product har set ka cover deta hai. Jo pehli row paas ho wahi jawab hai. Cited set, har akela note aur ek note ke bina har set usi function se guzarte hain.

## Code likho

Input padho, `check_answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · 2^m · m · w) hai aur extra space O(2^m · w) hai.

Aam galti: Har baar sabse bhaari note lena. Ye aksar sahi hota hai, isliye galti dikhna mushkil hai.

**Har citation se poochho: kya ye akela kaafi hai, aur kya iske bina line gir jaayegi?**
