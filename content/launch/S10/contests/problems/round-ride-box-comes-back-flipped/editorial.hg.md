## Samasya

**Har junction ke liye batao ki wahan se wapas wahin tak ki ride odd ramps se guzar sakti hai ya nahi.**

```text
Input   Output
5 5     11100
1 2 0
2 3 1
3 1 0
4 5 1
5 4 1
```

Junctions 1, 2 aur 3 ek ramp wala loop banate hain. Junctions 4 aur 5 do ramps wala loop banate hain, jo even hai.

## Samasya samjho

- Wapas aane wali ride ek hi strongly connected group ke andar rehti hai.
- Ride lanes dohra sakti hai, to wapas aane se pehle lamba chakkar bhi le sakti hai.
- Junction se usi junction ki lane bhi ginti hai.

> **Note:** Do alag groups ke beech ki lanes kabhi wapas aane wali ride me nahi hoti, to unke ramps matter nahi karte.

## Hal tak pahuncho

### Example 1: ek diagonal wala square

Lanes 1→2, 2→3, 3→4, 4→1 bina ramp ke lo, aur 1→3 ramp ke saath. Path 1, 2, 3, 4 par saare marks 0 hain. Lane 1→3 kehti hai ki 3 ka mark 1 hona chahiye. To koi ride dabba palat-ti hai: jaise 1→3→4→1.

**Kyun ye example?** Jo lane sehmat nahi wo shortcut hai, loop band karne wali lane nahi. Dono tarah ki lanes check karni hain.

### Brute force

Har junction se (junction, dabbe ki side) par search karo. Ye 25000 searches tak hain, har ek 75000 steps ki.

### Optimal

Strongly connected groups nikaalo. Har junction ko mark do: depth-first search me parent ka mark, lane par ramp ho to ulta. Group search tree ka ek juda hua tukda hota hai, to tree lanes par marks sahi rehte hain. Andar ki saari lanes marks se sehmat hon to har wapsi wali ride even hai. Ek lane u→v na maane to us lane wali ride aur doosre raaste wali ride alag parity ki hain, aur dono ek hi wapsi path se band hoti hain, to ek odd hai.

## Code likho

Input padho, `flipJunctions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-ride-box-comes-back-flip-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: lanes ki disha bhool kar poore jude hue map ko colour karna.

**Strongly connected group me ek asehmati har junction ko haan bana deti hai.**
