## Samasya

**Saari attention layers ke multiplications aur unke saare maps ke bytes bilkul sahi gino.**

```text
Input                Output
2                    264 72
1 2 1 3 4 float32    24960 4800
2 4 3 10 8 float16
```

3 tokens wali ek layer ko chaar matrices ke liye 192 aur scores aur mix ke liye 72 multiplications chahiye. 9 numbers ke 2 maps 72 bytes lete hain.

## Samasya samjho

- Scores aur mix ka kaam heads ki ginti par nirbhar nahi karta.
- Maps ki memory karti hai: har head apna alag map rakhta hai.
- Batch aur layers dono jawabon ko bas guna karte hain.

> **Note:** Chhote texts mein chaar matrices zyada mehnge hain. `n` jab `d` ke double se aage jaata hai to scores aur mix aage nikal jaate hain, aur wo `n` ke square se badhte hain. Isiliye lambe texts mehnge padte hain.

## Hal tak pahuncho

### Example 1: 5 tokens, size 6, 3 heads

Matrices mein 4 · 5 · 36 = 720 lagte hain. Ek head ka size 2 hai, uske scores 5 · 5 · 2 = 50 aur mix 50 aur: har head 100, 3 heads ke 300. Kul 1020. Maps mein 3 · 25 = 75 numbers hain, float64 mein 600 bytes.

**Kyun ye example?** Isme dikhta hai ki head ka size aur heads ki ginti kat jaate hain: 2 · 25 · 6 bhi 300 hai.

### Brute force

Head ke baad head, layer ke baad layer aur text ke baad text jodo. Jawab sahi hai par pattern chhup jaata hai, jabki tum turant dekhna chahte ho ki `n` double hone par kya hoga.

### Optimal

Ek layer aur ek text mein `4nd²` aur `2n²d` multiplications lagte hain, aur maps mein `heads · n²` numbers hote hain. `layers` aur `batch` se guna karo, aur maps ko ek number ke bytes se bhi, sab Python ke whole numbers mein.

## Code likho

Input padho, `attention_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `d / heads` ko ek slash se likhna. Jawab float ban jaata hai aur 16 se zyada digits hote hi aakhri digits galat ho jaate hain.

**Heads kaam mein muft hain par memory mein nahi, aur tokens ka daam do baar lagta hai.**
