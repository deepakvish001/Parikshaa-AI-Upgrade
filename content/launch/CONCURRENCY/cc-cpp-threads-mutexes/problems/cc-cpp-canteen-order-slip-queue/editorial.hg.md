## Samasya

**Aisi queue kaise banayein jise kai threads use karein, aur khaali queue se lene wala wait kare?**

```text
Input      Output
5          4
1 4        7
1 7        empty
2          left
3          cooked 50 60 70
3          order ok
2 3
50 60 70
```

Script 4 aur 7 push karti hai, isliye `pop` 4 deta hai, agli call 7 aur aakhri ko kuch nahi milta. Phir do cooks khaali queue par wait karte hain aur 50, 60, 70 paate hain.

## Samasya samjho

- `pop` wait karta hai, `tryPop` nahi.
- Queue har function share karta hai, isliye har ek lock karta hai.
- Queue khaali ho tab bhi cook jaag sakta hai.

> **Note:** queue khaali nahi hai ye check karna aur front lena ek hi lock ke andar hona chahiye.

## Hal tak pahuncho

### Example 1: bekaar mein jagaya gaya cook

Cook khaali queue par `pop` karta hai aur so jaata hai, jisse mutex chhoot jaata hai. Koi use jagata hai. Wo check karta hai: abhi bhi khaali, to phir so jaata hai. Counter 12 push karke notify karta hai. Cook jaagta hai, check karta hai, slip paata hai aur lock pakde hue 12 leta hai.

**Kyun ye example?** ismein dono case hain, jhootha wake-up aur asli.

### Brute force

`pop` endless loop mein `tryPop` call kar sakta hai. Jawab sahi aate hain, par har wait karta cook bekaar mein ek core busy rakhta hai.

### Optimal

Ek `deque` aur ek mutex rakho. `push` lock karke peeche jodta hai aur `notify_one` karta hai, kyunki ek nayi slip ek cook ke kaam ki hai. `pop` `unique_lock` leta hai, `!slips.empty()` predicate ke saath wait karta hai, phir front leta hai. `tryPop` lock karta hai, khaali ho to `false` deta hai, aur kabhi wait nahi karta.

## Code likho

Ek `OrderQueue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + p) hai aur extra space O(q + p) hai.

Aam galti: `if (slips.empty()) wait(lock);` likh kar front lena. Jhoothe wake-up ke baad lene ko kuch hota hi nahi.

**Khaali rahe tab tak loop mein wait karo, aur push ke baad notify karo.**
