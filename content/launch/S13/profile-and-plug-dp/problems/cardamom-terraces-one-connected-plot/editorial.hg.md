## Samasya

**Bahut lambi aur patli strip par free cells ke connected sets gino.**

```text
Input   Output
4 2 2   24
..
#.
```

Free cells right column me ek chain banate hain aur left me do extra cells hain. Right column ke sabse neeche wale cell ke hisaab se ginne par 2, 3, 8 aur 9 milte hain, aur do extra cells akele 2 dete hain. Kul 24.

## Samasya samjho

- `n` 10^18 tak ho sakta hai, par `m` zyada se zyada 5 hai aur chattaanein dohrati hain.
- Plot kisi bhi row se shuru aur kisi bhi row par khatam ho sakta hai.
- Pattern ki aakhri copy beech me kat sakti hai.

> **Note:** Jo do parts abhi alag hain wo aage ki kisi row me mil sakte hain.

## Hal tak pahuncho

### Example 1: teen columns, do legs ke neeche ek poori row

Pehli row `.#.` lo aur doosri row `...`. Pehli row ke dono cells chuno. Wo do parts hain, isliye state 1, 0, 2 hai. Agar agli row teeno cells leti hai, to dono parts jud jaate hain aur state 1, 1, 1 hai. Agar wo sirf left aur beech wala cell leti hai, to right wala part chhoot jaata hai, aur ye plot nahi hai.

**Kyun ye example?** Chune hue cells dono case me same hain. Farak labels se padta hai.

### Brute force

Cells ka har set try karo. Row dar row chalne par bhi 10^18 steps bahut zyada hain.

### Optimal

State me pichhli row ke har cell ka label hai: 0 matlab nahi chuna, same label matlab jude hue cells. "Shuru nahi hua" aur "poora ho gaya" states bhi jodo. 5 columns ke liye sirf 52 states hain. Pattern ki har row ek matrix deti hai jo batati hai ki states kaise badalte hain. Ek copy ki matrices kram se multiply karo, result ki power `n div p` lo, aur phir pehli `n mod p` rows lagao.

## Code likho

Input padho, `plotCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cardamom-terraces-one-connecte-run]]

Time complexity O(S^3 · (p + log n)), S = 52 is the number of states for m = 5 hai aur extra space O(S^2) hai.

Aam galti: sirf chune hue cells store karna. Tab jo do parts kabhi nahi milte wo bhi ek plot gin liye jaate hain.

**Kam border states aur dohrati zameen ka matlab hai matrix power.**
