## Samasya

**Deliver hui chitthiyan gino aur unme sabse zyada forwards batao.**

```text
Input             Output
8                 6 3
0 1 2 2 6 5 1 4
```

Office 1, 2, 3, 4, 7 aur 8 sab office 1 tak pahunchte hain, jo deliver karta hai. Office 8 ko 3 forwards lagte hain. Office 5 aur 6 bas ek doosre ko bhejte hain.

## Samasya samjho

- `to[i] = 0` ka matlab office `i` deliver karta hai.
- Har office se ek chitthi chalti hai, to hum offices ginte hain.
- Deliver karne wale office par post hui chitthi 0 forwards leti hai.

> **Note:** Jo chitthi loop me ghus gayi wo bahar nahi aati, kyunki har office ka ek hi niyam hai.

## Hal tak pahuncho

### Example 1: ek chain aur ek loop

5 offices lo jinke niyam 0, 1, 2, 5, 4 hain. Office 1 deliver karta hai. Office 2, 1 ko bhejta hai to 1 forward, aur office 3 ko 2. Office 4 aur 5 loop hain. Jawab 3 chitthiyan aur 2 forwards.

**Kyun ye example?** Isme dono tarah ki chitthiyan hain, to dikhta hai kise ginna hai aur kise chhodna hai.

### Brute force

Har chitthi ko zyada se zyada n forwards tak follow karo. 100000 offices ki chain me karib 5 billion steps hote hain, bahut slow.

### Optimal

Har office se aage mat chalo. Ends se peeche chalo. Har office ke liye un offices ki list rakho jo usme bhejte hain. `to = 0` wale saare offices level 0 par queue me daalo. Unse mila har office ek level upar hota hai. Aakhir me queue ka size deliver hui chitthiyan hai. Loop wale offices kabhi milte hi nahi, to alag loop check nahi chahiye.

## Code likho

Input padho, `deliveredLetters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-forwarding-letters-that-a-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf forward karne wale offices ginna, aur apni chitthi khud deliver karne walon ko chhod dena.

**Jab har node se ek hi arrow ho, to jahan walk rukti hai wahan se peeche search karo.**
