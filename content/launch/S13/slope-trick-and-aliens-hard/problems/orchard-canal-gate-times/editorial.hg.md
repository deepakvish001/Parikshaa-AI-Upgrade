## Samasya

**Gates ke tree par khulne ke minute chuno taaki wait allowed ho aur wishes se farak kam se kam ho.**

```text
Input           Output
5               10
10 14 5 20 13
1 2 5
1 1 4
2 1 3
2 0 2
```

Gate 1 aur 2 ko unki wish milti hai. Gate 3, 4 aur 5 apni wish se 6, 3 aur 1 door hain, jisse 10 banta hai.

## Samasya samjho

- Limit sirf gate aur uske parent ke farak par hai.
- Minute negative ho sakte hain, isliye valid choice hamesha hai.
- Hume total chahiye, minutes nahi.

> **Note:** `parent[i] < i` hai, isliye gate `n` se 2 tak chalne par har child apne parent se pehle milta hai.

## Hal tak pahuncho

### Example 1: do children jo sehmat nahi

Nadi wale gate ki wish 5 hai. Do children uske saath hi khulte hain aur unki wish 0 aur 9 hai. Pehla child `|x - 0|` deta hai, doosra `|x - 9|`. 0 se 9 tak ke har `x` par dono ka milkar 9 lagta hai, aur `x = 5` nadi wale gate ko khush karta hai. Total 9 hai.

**Kyun ye example?** Har child ka akele loss 0 hai. 9 tabhi dikhta hai jab dono functions jodte hain, isliye bina compare kiye heaps milane par wo chhoot jaata hai.

### Brute force

Har gate ke liye minutes ki ek row wali table. Minutes me millions of values hain, 40000 gates ke liye bahut zyada.

### Optimal

Subtree ka loss uske gate ke minute ka convex function hai. Uske bend points do heaps me rakho, har ek ka apna lazy shift. Parent tak jaane par left points `high` se aur right points `low` se shift hote hain, dono pehle ke minutes ki taraf. Do functions jodne ke liye chhote wale ke points lo. Har point ek hinge hai: use uski side me push karo, aur kram toote to doosri side ka top paar bhejo. Minimum jitna badhta hai, wo jawab me judta hai.

## Code likho

Input padho, `leastShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orchard-canal-gate-times-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: heaps ko side ke hisaab se seedha mila dena. Do children ke lowest points alag jagah hote hain.

**Convex functions jodne ho to chhote wale ke hinges jodo.**
