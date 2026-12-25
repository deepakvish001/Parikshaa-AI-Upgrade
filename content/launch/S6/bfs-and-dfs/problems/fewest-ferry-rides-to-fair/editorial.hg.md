## Samasya

**Island 1 se island t tak sabse kam rides batao.**

```text
Input   Output
6 6 5   3
1 2
1 3
2 4
3 4
4 5
5 6
```

Ride 1 se island 2 ya 3, ride 2 se island 4, aur ride 3 se island 5. To island 5 ke liye 3 rides chahiye.

## Samasya samjho

- Ek ferry crossing ek ride hai, kisi bhi direction me.
- Hume sabse kam rides chahiye, koi bhi route nahi.
- t = 1 ho to jawab 0, aur route na ho to -1.

> **Note:** Kai routes ho sakte hain. Matlab sirf sabse chhote se hai.

## Hal tak pahuncho

### Example 1: alag lambai ke do raaste

Ferries 1-2, 2-3, 3-4 aur 1-4 lo. Queue island 1 se shuru hoti hai. Island 2 aur 4 ko 1 ride. Phir island 2 se island 3 ko 2 rides. Island 4 gina ja chuka hai, to use 3 nahi milta.

**Kyun ye example?** Depth pehle jaane wali search island 4 tak 3 rides me pahunch sakti thi. Queue aisa nahi karti.

### Brute force

Har island ki ride ginti rakho aur saari ferries baar baar padhkar ginti ghatao jab tak kuch badle. Ye 60000 ferries ko 60000 baar padh sakta hai.

### Optimal

Island 1 ko ginti 0 ke saath queue me daalo. Aage se island nikalo. Jis neighbour ki ginti abhi nahi hai, use is island ki ginti plus 1 do aur peeche daalo. k rides wale saare islands, k + 1 walon se pehle nikalte hain, to pehli ginti hi sabse chhoti hai.

## Code likho

Input padho, `fewestRides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-ferry-rides-to-fair-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: shortest distance ke liye stack ya recursion lagana. Usse raasta milta hai, sabse chhota nahi.

**Har step barabar ho aur kam se kam steps chahiye, to queue lagao.**
