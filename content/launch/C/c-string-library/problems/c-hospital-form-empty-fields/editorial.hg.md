## Samasya

**Line ko har bar par kaise kaatein ki khaali box bhi apna alag field rahe?**

```text
Input              Output
1                  3 [Ravi][34][Ward B]
<Ravi|34|Ward B>
```

Form mein do bars hain, isliye teen fields hain: naam, age aur ward. Yahan kuch khaali nahi hai.

## Samasya samjho

- Fields ki ginti hamesha bars ki ginti plus ek hoti hai.
- Khaali field ek sahi pointer hai jo `'\0'` par hai, isliye wo `[]` print hota hai.

> **Note:** fields `line` ke andar hi rehte hain; kuch copy nahi hota.

## Hal tak pahuncho

### Example 1: dono kinaron par khaali box

`|x|` lo. Shuru se search karte hi bar mil jaata hai: wo `'\0'` ban jaata hai aur field 0 khaali hai. Agla start `x` hai; uski search doosra bar dhoondti hai, to field 1 `x` hai. Agla start line ka ant hai. Koi bar nahi milta, loop ruk jaata hai, aur loop ke baad wali line khaali field 2 store karti hai.

**Kyun ye example?** dono khaali box bach gaye, aur aakhri wala sirf loop ke baad wali line ki wajah se hai.

### Brute force

Field number `f` ke liye shuru se chalo aur `f` bars gino. Ye sahi hai, par har field line par dobara chalta hai. 200000 bars par ye lagbhag bees hazaar million steps hain.

### Optimal

Jis field mein ho uska pointer `start` rakho. `strchr(start, '|')` agla bar deta hai. Wahan `'\0'` likho, `start` store karo, aur bar ke ek aage se chalo. Jab koi bar na bache, `start` hi aakhri field hai, use bhi store karo. `strtok` ye kaam nahi kar sakta: wo saath khade separators ko skip kar deta hai.

## Code likho

Input padho, `split_fields` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(1) hai.

Aam galti: `strtok` use karna, ya aakhri field sirf tab store karna jab usme characters hon.

**Ek bar, ek cut; phir jo field bacha use jodo.**
