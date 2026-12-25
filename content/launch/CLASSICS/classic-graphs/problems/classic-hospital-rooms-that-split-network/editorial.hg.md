## Samasya

**Wo rooms batao jinhe band karne se baaki kuch rooms ek doosre se alag ho jaate hain.**

```text
Input   Output
5 5     2 1 4
1 2
2 3
3 1
1 4
4 5
```

Loop 2, 3 aur line 4, 5 ke beech room 1 hi link hai. Room 5 tak ka akela link room 4 hai.

## Samasya samjho

- Rooms nodes hain aur corridors ek connected graph ke edges.
- Aise room ko aksar cut vertex ya articulation point kehte hain.
- Output ki shuruaat ginti se hoti hai.

> **Note:** Dead-end room kabhi critical nahi hota, aur ek bade loop me koi room critical nahi.

## Hal tak pahuncho

### Example 1: do triangles jo ek room share karte hain

Room 1, 2, 3 ek loop hain, aur room 3, 4, 5 doosra. 1 se shuru karke 2, 3, 4, 5 visit karo, numbers 1 se 5. Room 5 se 3 tak corridor wapas jaata hai, to uska low 3 hai, aur room 4 ka low bhi 3. Room 3 ka number 3 hai, aur uska child 4 uske upar nahi ja sakta, to room 3 critical hai. 3 se 1 wala corridor room 3 ko low 1 deta hai.

**Kyun ye example?** Yahan koi ek corridor critical nahi, phir bhi room 3 critical hai.

### Brute force

Har room ko ek ek karke band karo aur baaki hospital ghoomo. 50000 rooms par ye karib 5 billion steps hai, bahut slow.

### Optimal

Depth first ghoomo, apne stack se, kyunki path 50000 rooms lamba ho sakta hai. `num` discovery ka order hai. `low` wo sabse chhota `num` hai jise room ya uske neeche ka koi room parent wale corridor ke alawa kisi corridor se chhoota hai. Child khatam hone par parent chhota low le leta hai. Agar child ka low parent ke number se chhota nahi hai, to us child ke neeche sab kuch parent par depend karta hai. Shuru wale room ke upar kuch nahi, to wo tabhi critical hai jab walk me uske do ya zyada children hon.

## Code likho

Input padho, `criticalRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hospital-rooms-that-sp-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Start wala alag rule bhool jaana, ya strictly greater se test karna.

**Jo child apne parent ke upar nahi chadh sakta, wo parent ko critical banata hai.**
