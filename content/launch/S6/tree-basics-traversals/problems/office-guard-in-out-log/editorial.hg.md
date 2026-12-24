## Samasya

**Poore round me kamre me jaate waqt uska number aur nikalte waqt negative likho.**

```text
Input   Output
3       4 7 -7 9 -9 -4
4 7 9
```

Pehle 4 me jaate hain. 7 ke peechhe kuch nahi, to uski dono entries saath hain. 9 ke saath bhi yahi. Phir 4 band hota hai.

## Samasya samjho

- Har number ek kamra hai, aur `-1` yaani us side darwaza nahi.
- Pehla number main kamra hai.
- Jawab me har kamre ki do entries hain.

> **Note:** Recursive walk ka call stack bilkul yahi karta hai: call shuru hoti hai, kaam karti hai, khatam hoti hai.

## Hal tak pahuncho

### Example 1: ek chhoti branch aur ek tip

`8 3 6 -1 1` lo. 8 me andar, 3 me andar, 1 me andar, 1 se bahar, 3 se bahar, 6 me andar, 6 se bahar, 8 se bahar. To register hai 8 3 1 -1 -3 6 -6 -8.

**Kyun ye example?** Isse dikhta hai ki peechhe ke saare kamre dekhe jaane tak kamra khula rehta hai.

### Brute force

Apna stack rakho aur har kamre ka stage note karo. O(n) hai, par stages khud sambhalne padte hain.

### Optimal

Recursive call kamre ki ek visit hai. Call shuru hote hi number jodo, peechhe wale kamron ke liye do calls karo, aur return se theek pehle negative number jodo. Har kamre me ek baar jaate aur ek baar nikalte hain, to har kamre ki do entries hain.

## Code likho

Input padho, `guardLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-guard-in-out-log-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: do calls ke beech exit likhna, jisse peechhe ka kamra dekhe bina kamra band ho jaata hai.

**Call shuru hote ek entry aur khatam hote ek entry.**
