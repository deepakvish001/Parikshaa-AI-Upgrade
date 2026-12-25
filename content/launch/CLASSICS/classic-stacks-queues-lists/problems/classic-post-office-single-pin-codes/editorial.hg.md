## Samasya

**Sorted linked list me sirf wahi codes rakho jo theek ek baar aaye hain.**

```text
Input           Output
7               1 5 9
1 2 2 5 7 7 9
```

Codes 2 aur 7 do baar hain, to unke saare bags hat jaate hain aur 1, 5, 9 bachte hain.

## Samasya samjho

- Barabar codes hamesha padosi hote hain.
- Saari copies jaati hain, sirf extra nahi.
- Head khud bhi hat sakta hai.

> **Note:** Head se pehle helper node ho to pehle bag ke liye alag case nahi chahiye.

## Hal tak pahuncho

### Example 1: do block saath saath

4, 4, 6, 6, 8 lo. Dummy par agla block do 4 ka hai, to 6 se jodo. Agla block do 6 ka hai, to 8 se jodo. Code 8 akela hai aur rehta hai.

**Kyun ye example?** Saath lage blocks us aadat ko pakadte hain jisme hatane ke turant baad aage badh jaate hain.

### Brute force

Har node ka code poori list chal kar gino. 100000 nodes par ye 10^10 steps hain.

### Optimal

Head se pehle dummy node lagao aur `prev` ko aakhri pakke node par rakho. `prev.next` aur uske baad wale node ka code same ho to us code wale saare nodes paar karo aur `prev.next` wahan jodo, `prev` mat hilao. Warna `prev` aage badhao.

## Code likho

Input padho, `keepSingles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-single-pin-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Dohraye code ki ek copy rakh lena, ya block hatate hi `prev` badha dena.

**`prev` tabhi badhao jab pakka ho ki node rehne wala hai.**
