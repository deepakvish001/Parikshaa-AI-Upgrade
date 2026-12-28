## Samasya

**Har dinner ko uski mess ke baaki dinners se guess karo, aur honest error ki tulna kind error se karo.**

```text
Input          Output
2              19.000000 8.000000 16.000000 13.000000 4.000000
5 20           38.800000 16.000000
3 1 3 3 1      5.000000 3.000000 3.000000
10 4 16 22 8   5.333333 0.000000
3 5
7 2 2
9 3 3
```

Mess 3 ke pehle dinner mein 10 khaaya gaya. Baaki mein 16 aur 22, isliye guess 19 hai aur galti 9.

## Samasya samjho

- Har row ka apna guess hai, isliye ek mess ki rows ke guess alag ho sakte hain.
- `honest` row ko bahar rakhta hai, `kind` andar.
- Mess numbers sirf naam hain. Unme gap ho sakte hain aur wo bahut bade ho sakte hain.

> **Note:** Jis mess mein $c$ dinners hain, wahan honest galti kind galti ki theek $c / (c - 1)$ guni hai. 2 dinners par dugni; 1000 par dono lagbhag barabar.

## Hal tak pahuncho

### Example 1: ek chhoti mess

Ek mess mein 6, 9 aur 15 hain. Total 30, ginti 3. Guesses 24 / 2 = 12, 21 / 2 = 10.5 aur 15 / 2 = 7.5 hain. Galtiyan 6, 1.5 aur 7.5, squares 36, 2.25 aur 56.25, isliye `honest` 31.5 hai. Average 10 ke saath squares 16, 1 aur 25 hain, isliye `kind` 14 hai.

**Kyun ye example?** Teen rows hi dikha deti hain ki har guess us row se door jaata hai jise wo chhodta hai.

### Brute force

Har row ke liye baaki dinners dobara jama karo. 40,000 dinners ki ek mess mein ye 1.6 billion baar dekhna hai.

### Optimal

Ek row ke bina total wahi total minus wo row hai, aur ginti ek kam ho jaati hai. Isliye har mess ko ek baar jodo, mess ke naamon ki jagah chhote numbers 0, 1, 2 lekar. Phir indexing se total aur ginti rows ko wapas do, aur ek formula saare guesses de deta hai. Jin rows ki ginti 1 hai wo fallback leti hain, isliye unke liye 0 se divide mat karna.

## Code likho

Input padho, `judge_by_others` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Row ko total se nikaal kar bhi poori ginti se divide karna. Har guess chhota ho jaata hai.

**Ek ko bahar rakhna ho to use ghatao, shuru se mat jodo.**
