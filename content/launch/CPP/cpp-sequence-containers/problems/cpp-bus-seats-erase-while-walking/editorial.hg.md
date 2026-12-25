## Samasya

**Vector se har match karne wale rider ko kisi ko chhode bina kaise nikaalte ho?**

```text
Input    Output
6        2 11 12 1
1 11 3   0 1
1 12 3   1 13 0
1 13 5   inside
2 3
2 4
2 5
```

Stop 3 par saath khade riders 11 aur 12 dono utarte hain aur ek rider bachta hai. Stop 4 par koi nahi utarta. Stop 5 par rider 13 utarta hai aur bus khali ho jaati hai.

## Samasya samjho

- Us stop wale saare riders ek hi halt par utarte hain.
- Jo rukte hain unka kram wahi rehta hai.
- Lautaye gaye tickets list ke kram mein hote hain.

> **Note:** do match karne wale riders ka saath saath hona hi laaparwah loop ko todta hai.

## Hal tak pahuncho

### Example 1: do padosi utarte hain

Riders A(2), B(2), C(7) lo aur 2 par halt karo. `it` A par hai jo match karta hai, to A bachaya aur erase hua. Lautaya iterator B par hai, jo pehli place par aa gaya. B bhi match karta hai aur erase hota hai. Ab `it` C par hai, jo rukta hai, to `++it` `end()` par pahunchta hai.

**Kyun ye example?** hamesha aage badhne wala loop B ko kood jaata.

### Brute force

Rukne wale riders ko nayi vector mein copy karo, baaki ko jama karo, phir nayi vector wapas assign karo. Ye aasaan aur sahi hai, par doosri list lagti hai.

### Optimal

`erase` hataye gaye element ke peeche sab kuch ek place baayein sarka deta hai, aur us jagah se aage ke saare iterators invalid ho jaate hain. Wo ek naya iterator lautata hai jo ab us jagah khade element par hai. Isliye erase ke baad wahi value lo, aur iterator tabhi badhao jab kuch hataya na ho. Isi wajah se `for` loop ka teesra hissa khali hai.

## Code likho

Input padho, `getDown` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: har round ke baad `++it` ya `i++` likhna, jisse khali jagah mein sarka rider chhoot jaata hai.

**Erase agla iterator deta hai, use hi lo.**
