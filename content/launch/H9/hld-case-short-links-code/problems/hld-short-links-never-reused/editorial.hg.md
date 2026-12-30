## Samasya

**Har bill ko aisa code do jo kisi link ka kabhi nahi tha, aur har type kiye code par batao ki wo khulta hai, khatam hai, ya kabhi tha hi nahi.**

```text
Input                 Output
11                    2
6 3 1                 2
new 0 r1 b1 10        R011
new 0 r1 b1 10        taken
name 1 r2 b2 5 Roll   0
name 1 r3 b3 5 r0LL   b2
new 1 r4 b4 20        gone
open 2 roll           1
open 10 2             b5
new 10 r5 b5 5        unknown
open 12 i
open 12 3
```

Code `2` 10 par khatam hota hai. Agla create `2` aur `0` draw karta hai, dono pehle diye ja chuke hain, phir `1` milta hai. Purana `2` type karne wale ko `gone` dikhta hai, `r5` ka bill nahi.

## Samasya samjho

- Draw kiya code aur chuna hua naam ek hi jagah rehte hain, isliye ek hi record dono ka jawab de.
- `gone` aur `unknown` alag khabar hain: pehle customer ke paas purana bill hai, doosre ne galat type kiya.
- Jawab kho jaaye to printing job request dohrata hai. Doosra code dene se ek bill par do codes ho jaate.

> **Note:** Text ko ek hi baar saaf karo, class me aate hi. Uske baad har comparison seedha hai.

## Hal tak pahuncho

### Example 1: naam ke saamne draw

Size 2, length 1. Koi 1 second ke liye naam `o` leta hai; uska saaf roop `0` hai. Baad me source `0` nikaalta hai: diya ja chuka, 1 fail draw. Phir `1`: khaali hai. Agle create ko dono diye hue milte hain, wo 3 baar fail hota hai aur length 2 par jaata hai.

**Kyun ye example?** Naam kab ka khatam ho chuka tha, phir bhi uske code ne draw ko roka. Yahi niyam kaagaz ko surakshit rakhta hai.

### Brute force

Saare creates ki list rakho aur har baar use poora dekho. 3000 lines par ek sawaal ke 3000 tak kadam; saalon ke bills par ye arabon me hai.

### Optimal

Code se target aur expiry tak ek dict rakho, aur usme se kabhi delete mat karo. "Kya ye diya gaya tha" ka jawab draws aur naam dono ko wahi deta hai, aur expiry ka samay khule ko khatam se alag karta hai. Request se pehle jawab tak doosra dict baaki kaam se pehle dekho, taaki repeat kuch draw na kar sake.

## Code likho

Ek `Links` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) dict steps per call, plus the failed draws hai aur extra space O(q) hai.

Aam galti: Jagah bachane ke liye link khatam hote hi use delete karna. Page ja sakta hai, par code record me rehna chahiye.

**Link khatam ho sakta hai, par uske liye chhapa code hamesha ke liye istemaal ho chuka hai.**
