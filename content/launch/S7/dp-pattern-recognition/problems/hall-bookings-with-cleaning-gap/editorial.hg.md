## Samasya

**Safai ka gap rakhte hue aise shows maano jinse sabse zyada paisa mile.**

```text
Input   Output
4 1     14
1 3 5
3 5 6
4 6 5
7 9 4
```

Gap 1 me shows 1-3, 4-6 aur 7-9 saath chal sakte hain aur 14 dete hain.

## Samasya samjho

- Show poora liya jaata hai ya bilkul nahi.
- Agla start kam se kam `end + g` hona chahiye.
- Requests kisi khaas kram me nahi aati.

> **Note:** Input ka kram kuch nahi batata. End time ka kram batata hai.

## Hal tak pahuncho

### Example 1: ek lamba show banaam do chhote

Show 0-10 ki fee 8, 0-4 ki 5 aur 6-10 ki 5 hai, gap 2. Dono chhote show saath chalte hain, kyunki 4 + 2 = 6, aur 10 dete hain, to wahi jeette hain.

**Kyun ye example?** Minute 6 par theek fit hona check karta hai ki gap sahi padha gaya.

### Brute force

Requests ka har set try karo. 30000 requests ke liye namumkin.

### Optimal

End time se sort karo. `best[i]` pehle `i` shows ka sabse zyada paisa hai. Show `i` ko chhodo to `best[i]`, lo to uski fee aur `best[j]`, jahan `j` un pehle shows ki ginti hai jo `start − g` tak khatam hote hain. Ends sorted hain, to `j` binary search se milta hai. Bada value rakho.

## Code likho

Input padho, `bestFees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hall-bookings-with-cleaning-ga-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: end time se greedy lena. Wo shows ginta hai, paisa nahi.

**Intervals par weight ho to end se sort karo aur binary search se peeche dekho.**
