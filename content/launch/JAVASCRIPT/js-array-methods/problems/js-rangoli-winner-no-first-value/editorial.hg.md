## Samasya

**Har gali mein kaunsi entry jeetti hai, aur khaali gali `TypeError` se kaise batayein?**

```text
Input      Output
1          chitra 9
3
asha 3
bela 7
chitra 9
```

Scores 3, 7 aur 9 hain, isliye best asha se bela aur phir chitra hota hai, aur chitra 9 se jeetti hai.

## Samasya samjho

- Score negative ho sakta hai.
- Khaali gali ka ant `TypeError` mein hona chahiye, kisi nakli entry mein nahi.

> **Note:** register sirf `reduce` deta hai.

## Hal tak pahuncho

### Example 1: teen entries

u, v aur w ke scores `-6`, `-1`, `-1` lo. First value ke bina `best` u se shuru hota hai aur function pehli baar v ke saath call hota hai. -1 bada hai -6 se, to v best banta hai. Phir w ka -1 hai, jo -1 se bada nahi, isliye v rehta hai. Winner v hai.

**Kyun ye example?** ismein negative winner aur tie dono dikhte hain.

### Brute force

Entries array mein daalo, score se sort karo aur barabar walon ka order rakho, phir pehli lo. Ek item ke liye poori sorting ka kharcha hota hai.

### Optimal

`reduce` ko sirf function do. Pehli entry shuruaati best ban jaati hai, aur baad ki entry use tabhi hatati hai jab score strictly bada ho, isliye tie mein pehli wali rehti hai. Entry na ho to `reduce` ke paas shuru karne ko kuch nahi, aur wo khud `TypeError` throw karta hai, jo statement maangta hai. Koi sentinel value nahi chahiye, isliye koi score range ise nahi todti.

## Code likho

Input padho, `champion` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(1) hai.

Aam galti: score 0 jaisi first value dena. Wo negative entries se jeet jaati hai, aur khaali gali ab throw nahi karti.

**First value tabhi chhodo jab pehla item sahi shuruaat ho aur khaali list sach mein error ho.**
