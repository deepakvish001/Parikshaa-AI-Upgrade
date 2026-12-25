## Samasya

**Original ko chhede bina records ki list ki sudhri hui copy kaise banayein?**

```text
Input         Output
3 2           6 12 2
ravi food 4   12 12 0
asha gate 2   ravi food 7
john food 0   asha gate 2
food 3        john food 3
stage 5
```

Sample 1 mein `food` ke records 4 aur 0 se 7 aur 3 ho jaate hain, to total 6 se 12 hota hai aur do records alag hain.

## Samasya samjho

- Record tuple hai, isliye uske ghante assign nahi kiye ja sakte.
- Purana total call se pehle jaisa hi rehna chahiye.

> **Note:** team mein koi member na ho, ek ho ya kai.

## Hal tak pahuncho

### Example 1: ek naam ke do volunteers

Records `("om", "gate", 1)` aur `("om", "food", 1)`, sudhaar `gate 4`. Pehla unpack karo: team match hai, to `("om", "gate", 5)` append karo. Doosra unpack karo: match nahi, to use waise hi append karo. Purani list mein ab bhi 1 aur 1 hai.

**Kyun ye example?** faisla team se hota hai, naam se nahi, aur original bacha rehta hai.

### Brute force

`list(register)` se list copy karo aur copy ki matching jagahon par naye tuple likho. Ye sahi hai, kyunki copy alag list hai aur tuples khud kabhi nahi badalte.

### Optimal

Records par ek baar chalo. `name, group, hours = record` teeno hisson ko padhne layak naam deta hai. Team match ho to zyada ghanton wala naya tuple append karo; warna purana record, jise dono lists mein share karna safe hai kyunki tuple ko koi badal nahi sakta. Nayi list return karo.

## Code likho

Input padho, `add_hours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `register[i] = ...` likhna. Tuple caller ki list ke andar badal jaata hai, to purana panna gaya.

**Tuple jaisa hai waisa rehta hai; sudhaarna ho to naya banao.**
