## Samasya

**Is mahine ke groups ko aise number do ki purane number apne patients ke paas rahein.**

```text
Input
1
{"old": {"shop-1": 1, "camp-1": 1, "shop-2": 2, "shop-3": 3}, "groups": [["shop-3", "camp-9"], ["camp-8"], ["shop-1", "camp-1", "shop-2"]], "next_number": 4}

Output
{"moved": [[2, 1]], "next_number": 5, "numbers": [3, 4, 1]}
```

3 aur 1 wahin rehte hain jahan unke records hain, naye record ko 4 milta hai, aur number 2 ab 1 par move ho gaya.

## Samasya samjho

- Ek purane number ka zyada se zyada ek waaris hai, isliye do groups ka number same nahi ho sakta.
- Ek group ko kai number mil sakte hain: do patients asal mein ek nikle.
- `moved` se purani parchiyan kaam ki rehti hain: jo number 2 lekar aaye wo 1 par milta hai.

> **Note:** Saare mahino ka `moved` rakho, aur use ant tak follow karo. January ki parchi do baar move ho chuki ho sakti hai.

## Hal tak pahuncho

### Example 1: galat jodi hui cheez alag hoti hai

Records a, b, c ka number 1 tha. Is mahine a aur b ek group hain, c doosra. Number 1 do records wale group ko jaata hai, aur c ko naya number milta hai.

**Kyun ye example?** Dono groups keh sakte hain "mere paas number 1 ka record hai". Kaun rakhega, ye sirf ginti tay karti hai.

### Brute force

Har purane number ke liye saare groups dekho aur gino. Aasaan hai, par 50,000 numbers aur 80,000 records par arabon baar dekhna padta hai.

### Optimal

Groups ko ek baar dekho. Group ke andar purane numbers gino, aur har number ke liye sabse badi ginti aur uska group yaad rakho; sirf badi ginti use badalti hai, isliye barabari mein pehla group jeetta hai. Phir jama karo ki har group ko kya mila, aur baanto: sabse chhota, moved, ya naya.

## Code likho

Input padho, `carry_numbers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + p log p) per case hai aur extra space O(r) hai.

Aam galti: Har group ko apna number khud chunne dena. Alag hone ke baad dono aadhe wahi number chunte hain, aur do patients phir ek card par aa jaate hain.

**Ye poochho ki har number kahan jaata hai, ye nahi ki har group kya chahta hai.**
