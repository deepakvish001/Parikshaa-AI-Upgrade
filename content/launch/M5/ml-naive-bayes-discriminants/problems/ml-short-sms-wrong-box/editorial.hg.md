## Samasya

**Message baantne wale program ke word chances theek karo, taaki chhote messages sahi box mein jaayen.**

```text
Input       Output
1           0 -1.791759
2 4 2 2 1   0 -0.693147
1 1 0 0
0 2 5 3
0 1
0 1 0 0
0 0 0 0
```

List mein 4 words hain aur box 0 mein 2, isliye uska total 2 + 4 = 6 hai aur word 1 ka chance 2/6. Box 1 mein 10 words hain, total 14, chance 3/14. Box 0, -1.79 se jeetta hai.

## Samasya samjho

- `counts` mein har message ki ek row aur list ke har word ka ek column hai.
- Jo word box ne kabhi nahi dekha, use bhi `alpha` milta hai.
- `1e-9` ke andar ke scores barabar hain aur sabse chhota box number jeetta hai.

> **Note:** Sirf labels dekhne se ye galti chhup sakti hai. Agar sab boxes mein lagbhag barabar words hon, to har score lagbhag utna hi zyada hota hai aur kram sahi rehta hai.

## Hal tak pahuncho

### Example 1: do boxes, ek bahut chhota

5 words ki list, alpha 1. Jis box mein a, a, b hain uska total 3 + 5 = 8 hai. Chances 3/8, 2/8, 1/8, 1/8, 1/8 hain, jod 1. Neeche 3 + 1 = 4 hota to jod 2 aata.

**Kyun ye example?** Ek row jodne mein kuch second lagte hain aur wo seedha tooti hui line dikha deta hai.

### Brute force

Ek box ke saare fractions ke upar ke hisse banao, unhe jodo, aur har ek ko usi jod se divide karo. Ye galat nahi ho sakta, kyunki jod unhi cheezon se bana hai.

### Optimal

Ek box ke upar ke hisse uske counts hain, plus `V` words mein se har ek ka ek `alpha`. Unka jod `total + alpha * V` hai. Program ne sirf ek `alpha` joda tha. Jahan `total` chhota hai wahan galti sabse badi hai, isliye chhote boxes zyada likely lagte the, aur message ka har word galti ko dohrata hai.

## Code likho

Input padho, `sort_messages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m · K) · V) hai aur extra space O(K · V) hai.

Aam galti: Word list ki length ki jagah box ke dekhe hue words ki ginti, ya boxes ki ginti le lena.

**Jab bhi chances banao, ek baar jod kar dekho: jod 1 hona chahiye.**
