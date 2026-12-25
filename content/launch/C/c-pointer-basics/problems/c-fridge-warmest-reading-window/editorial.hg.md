## Samasya

**Log badle bina window ki sabse badi reading ko kaise point karein?**

```text
Input       Output
5 3         2 7 7
2 7 4 7 1   4 7 14
1 5         1 2 16
3 5
1 1
```

Hour 2 aur 4 dono par 7 hai. Poore log ke liye pehla, yaani hour 2, chuna jaata hai; hour 3 se aage sirf hour 4 bachta hai.

## Samasya samjho

- `first` aur `last` dono window ke andar hain.
- Jawab ek jagah hai, pointer ke roop mein, sirf value nahi.

> **Note:** `const int *` waada karta hai ki reading mein likhega nahi; pointer khud aage badh sakta hai.

## Hal tak pahuncho

### Example 1: thandi window

-6, -2, -2 lo. `best` ko -6 par rakho. Agli reading -2 badi hai, to `best` wahan jaata hai. Aakhri -2 barabar hai, badi nahi, to `best` wahin rehta hai. Jawab hour 2 hai.

**Kyun ye example?** isme sirf negative values aur ek tie hai, wahi do jagah jahan jaldi wala solution phisalta hai.

### Brute force

Window ko copy karke copy ko sort karo. Value mil jaati hai par jagah kho jaati hai, aur har sawaal par extra memory aur time lagta hai.

### Optimal

`const int *best = first` rakho aur `p` ko `first + 1` se `p <= last` tak chalao. Jab `*p > *best` ho, `best = p` karo. `add_to` mein parameter `long long *const total` fixed pointer hai: ise hilate nahi, sirf `*total += *value` likhte hain. Total `long long` hai kyunki ek arab ki 2000 values `int` mein nahi aati.

## Code likho

Input padho, `warmest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * q) hai aur extra space O(1) hai.

Aam galti: sabse badi value 0 se shuru karna, jo tab fail hota hai jab har reading zero se neeche ho.

**Pehle element se shuru karo, aur jo nahi badalna wo `const` se batao.**
