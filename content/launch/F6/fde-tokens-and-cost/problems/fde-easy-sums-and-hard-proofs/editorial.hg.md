## Samasya

**Saste model se sirf un topics mein shuru karo jahan paisa bachta hai, aur check mein fail hua jawab kabhi mat do.**

```text
Input
1
{"cheap_cost": 10, "strong_cost": 100, "trial": 2, "questions": [{"id": "Q1", "topic": "proof", "cheap": "so AB = CD", "strong": "SAS", "right": "SAS"}, {"id": "Q2", "topic": "proof", "cheap": null, "strong": "RHS", "right": "RHS"}, {"id": "Q3", "topic": "proof", "cheap": "ASA", "strong": "ASA", "right": "ASA"}]}

Output
{"cheap_calls": 2, "results": [{"answer": "SAS", "by": "strong", "id": "Q1"}, {"answer": "RHS", "by": "strong", "id": "Q2"}, {"answer": "ASA", "by": "strong", "id": "Q3"}], "spent": 320, "strong_calls": 3}
```

Sasta model dono trial proofs mein fail hota hai. Teesri koshish 110 ki padne ki ummeed hai, 100 ke mukable, isliye Q3 seedha aage jaata hai.

## Samasya samjho

- Saste ka fail hua jawab dono calls ka kharcha hai. Koshish ki keemat yahi hai.
- Record topic ka hota hai; saare topics ka average kharab walon ko chhupa deta hai.
- Check hi saste model ko safe banata hai. Uska khud ka "mujhe pakka pata hai" koi check nahi hai.

> **Note:** Jo topic ek baar seedha strong par chala gaya, wahin rehta hai, kyunki uska record ab badhta nahi. Asli use mein pachaas mein se ek question saste ko phir bhejo: models behtar hote rehte hain.

## Hal tak pahuncho

### Example 1: prices 3 aur 10

5 tries mein 2 paas. Aise das questions 10 × 3 + 6 × 10 = 90 ke padte, 100 ke mukable, isliye saste ke saath raho. 7 tries ke baad bhi 2 paas: 7 × 3 = 21, aur 2 × 10 = 20, isliye ruko.

**Kyun ye example?** Yahan sasta model aadhe se kam baar sahi hai aur phir bhi paisa bachata hai, jab tak uska hissa 10 mein 3 se neeche na jaaye.

### Brute force

Har question se pehle topic ki poori diary padho aur do fractions milao. Jawab sahi hai, par 1000 questions mein diary 1000 baar padhi jaati hai.

### Optimal

Har topic ke liye tries aur paas ki ginti rakho. Saste se shuru karna tab theek hai jab `cheap_cost + (n - ok) / n * strong_cost < strong_cost`. `n` se guna karo to ye `cheap_cost * n < strong_cost * ok` banta hai, poore numbers mein.

## Code likho

Input padho, `solve_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per question hai aur extra space O(k) hai.

Aam galti: Ye poochna ki sasta model galat se zyada baar sahi hai ya nahi. 1 aur 100 ke prices par bees mein ek baar sahi hona bhi kaafi hai, aur 90 aur 100 par teen mein do baar bhi nahi.

**Sasta model kitni baar sahi hona chahiye, ye prices tay karte hain.**
