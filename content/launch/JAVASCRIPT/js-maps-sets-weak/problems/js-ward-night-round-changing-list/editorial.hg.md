## Samasya

**Round ke beech list badle to patients kis order mein dekhe jaate hain?**

```text
Input   Output
3 3     5 2 9 5
5 8 2   2 9 5
5 D 8
5 A 9
2 B 5
```

List 5, 8, 2 se shuru hoti hai. 5 ke orders 8 ko hataate hain aur 9 jodte hain, isliye walk 2 aur 9 par jaati hai. Patient 2, 5 ko 9 ke peeche bhejta hai, aur walk ko 5 phir milta hai.

## Samasya samjho

- Orders sirf pehli visit par chalte hain, isliye round hamesha khatam hota hai.
- Maujood number par `A` uski purani jagah rakhta hai; sirf `B` use hilata hai.
- Doosri line wo `Set` dikhati hai jise tumhare function ne badla hai.

> **Note:** jo number kat kar dobara likha gaya wo end mein ek nayi entry hai.

## Hal tak pahuncho

### Example 1: peeche jaane wala patient

List 1, 2 lo jahan patient 1 ka order `B 1` hai. Walk 1 ko dekhti hai, use delete karke add karti hai, to list ab 2, 1 hai. Walk 2 par jaati hai aur phir 1 tak dobara pahunchti hai. Answer 1 2 1 hai.

**Kyun ye example?** ek number do baar visit hua, jabki `Set` use kabhi do baar nahi rakhta.

### Brute force

Ek array rakho aur har likhi entry ko badhta hua stamp do. Har step par array mein pichhle stamp ke baad wala pehla stamp dhoondo. Ye sahi hai par har baar poori list dhoondta hai, jo 20000 patients par slow hai.

### Optimal

JavaScript ka `Set` insertion order rakhta hai, aur badalte waqt bhi uska iterator valid rehta hai: deleted items chhoot jaate hain aur naye tak pahunch hoti hai. Isliye `ward` par hi walk karo. Ek `done` set rakho taaki orders ek hi baar chalein. `B` ke liye `delete` tabhi `true` deta hai jab number tha, aur tab `add` use end mein rakhta hai.

## Code likho

Input padho, `nightRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n + q) hai.

Aam galti: `[...ward]` yaani jami hui copy par walk karna, jo kate patients rakhti hai aur naye chhod deti hai.

**Set ki walk live hoti hai: aage se jo delete kiya wo gaya, jo add kiya wo aayega.**
