## Samasya

**Batch ki tables ka kitna hissa khaali hai, ye diye hue kram mein aur length se sort karke nikalo.**

```text
Input     Output
1         0.272727 0.111111
4 2
2 6 3 5
```

Diye hue kram mein dono batches mein ek chhoti aur ek lambi request hai, isliye 22 mein 6 slots khaali hain; sort karne par 18 mein sirf 2.

## Samasya samjho

- Har batch apni sabse lambi request jitna chauda hai, sab requests ki sabse lambi jitna nahi.
- Chhote aakhri batch mein kam rows hoti hain, khaali rows nahi.
- Share saare batches ko milakar ek hi baar divide karke milta hai.

> **Note:** Asli server sab kuch sort nahi karte, kyunki kisi request ko hamesha intezaar nahi karwa sakte. Wo abhi intezaar kar rahi lagbhag barabar length ki requests ko saath rakhte hain.

## Hal tak pahuncho

### Example 1: do-do ke batch mein paanch requests

Lengths 1, 7, 2, 6, 4 aur `b` = 2. Diye hue kram mein tables mein 14, 12 aur 4 slots hain: kul 30. Tokens 20 hain, to share 10/30. Sort karke 1, 2, 4, 6, 7 par 4, 12 aur 7 slots: 23, to 3/23.

**Kyun ye example?** Isme aakhri batch chhota hai, aur dono kram mein usme alag request aati hai.

### Brute force

Har batch ki har row par chalo aur sabse lambi row se farq jodo. Ye sahi hai, par saara kaam Python loop karta hai.

### Optimal

Asli tokens kabhi nahi badalte, isliye sirf slots ginne hain. `np.maximum.reduceat` ko blocks ke shuru hone ki jagah do, to wo har block ki sabse badi length deta hai. Block ki rows se guna karo, jodo, tokens ghatao aur divide karo. Phir sort ki hui copy par yahi karo.

## Code likho

Input padho, `empty_share` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Batches ke shares ka mean lena. Tab ek chhoti si table ka wazan badi table jitna ho jaata hai.

**Batch apni sabse lambi row jitna dheema hai, isliye milti-julti rows saath rakho.**
