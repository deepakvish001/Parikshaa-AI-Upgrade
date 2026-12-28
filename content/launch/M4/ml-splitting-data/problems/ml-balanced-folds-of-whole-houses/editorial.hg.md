## Samasya

**Poore gharon ko office ke rules se `k` piles mein baanto, aur har row ki pile aur har pile ka size batao.**

```text
Input                 Output
2                     0 1 1 0 1 0 0 1 1 0
10 2                  5 5
5 2 9 5 2 4 5 9 2 7   3 1
1 0 1 1 0 1 0 0 0 0   0 0 1 2
4 3                   2 1 1
8 8 1 6               0 0 0
0 0 0 0
```

Ghar 5 aur 2 dono piles ko 3 rows tak bharte hain. Ghar 9 pile 1 leta hai, kyunki pile 0 mein pehle se 2 late rows hain.

## Samasya samjho

- Gharon ki line baantne se pehle tay hoti hai aur kabhi nahi badalti.
- Pile ko uski rows se dekha jaata hai, gharon ki ginti se nahi.
- Late rows sirf tie todti hain. Wo kam rows wali pile ko kabhi nahi haraati.

> **Note:** Sabse bade ghar pehle jaate hain kyunki chhote ghar baad mein khaali jagah bhar sakte hain. Ant mein aaya bada ghar apni pile se bahar nikal jaata.

## Hal tak pahuncho

### Example 1: chaar ghar, do piles

Ghar A, B, C, D ki 5, 4, 2, 2 rows hain aur koi late row nahi, `k` 2 hai. A pile 0 mein jaata hai (5 rows), B pile 1 mein (4 rows). C pile 1 mein, ab 6. D pile 0 mein, ab 7. Piles mein 7 aur 6 rows hain.

**Kyun ye example?** Isse dikhta hai ki agli pile ab tak ki rows se tay hoti hai, baari baari se nahi.

### Brute force

Har baar agla ghar, uski rows aur uski pile shuru se dhoondho. 50,000 ghar aur 50,000 rows par ye ek billion se zyada steps hain.

### Optimal

House numbers ko 0, 1, 2 mein badlo aur har ghar ki rows aur late rows ek baar mein gino. Minus rows, minus late rows, number ki keys se sort karo. Ab triples (rows, late rows, pile number) ka heap rakho. Triples baayein se daayein compare hote hain, theek rules ki tarah, isliye top hi sahi pile hai. Top ko usi pile se badlo jisme ghar jud chuka hai. Ant mein har row ke ghar se gharon ki pile ko index karo.

## Code likho

Input padho, `deal_houses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Gharon ko baari baari dena, 0, 1, 2, 0, 1, 2. Ek bahut bada ghar tab apni pile ko bahut bhaari bana deta hai.

**Sabse bada pehle, sabse khaali pile mein.**
