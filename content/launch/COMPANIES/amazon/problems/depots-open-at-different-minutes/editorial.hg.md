## Samasya

**Alag minute par shuru hone wale depots me se har ek kitne blocks tak sabse pehle pahunchta hai, ye gino.**

```text
Input   Output
2 4 2   5 2
....
.#..
1 1 0
1 4 1
```

Depot 1 ko ek minute pehle shuru hone ka fayda hai. Do blocks par uski depot 2 se barabari hoti hai aur chhote number se wo jeetta hai, to counts 5 aur 2 hain.

## Samasya samjho

- Pahunchne ka minute = start minute + talaab bachakar sabse kam kadam.
- Pehle pahunchne wala jeetta hai, phir chhota depot number.
- Jis depot ka block uske shuru hone se pehle chala gaya, uske paas kuch nahi.

> **Note:** Jo block ek depot jeetta hai, uske usi depot ke shortest raste ke blocks bhi wahi jeetta hai, isliye ownership block se block aage de sakte hain.

## Hal tak pahuncho

### Example 1: 5 blocks ki ek row

Depot 1 right end par start 2 ke saath hai, depot 2 left end par start 0 ke saath. Depot 2 blocks 1, 2, 3 ko minute 0, 1, 2 par leta hai. Depot 1 block 5 ko minute 2 par aur block 4 ko minute 3 par, jahan depot 2 bhi minute 3 par pahunchta. Chhota number, depot 1, use leta hai.

**Kyun ye example?** Isme der se start aur tie dono dikhte hain.

### Brute force

Har depot se search chalao aur har block ki best jodi rakho. 20000 depot aur 100000 blocks me ye 2 billion steps hai.

### Optimal

Depots ko start minute se sort karo. Abhi ke minute me pahunche blocks rakho. Har step me unke khaali padosi agle minute ke liye owner ko do, phir us minute par shuru hone wale depot ko uska block do. Ek minute ke andar chhota number bade ko hata deta hai. Badhne ko kuch na ho to agle start minute par kood jao.

## Code likho

Input padho, `serveCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:depots-open-at-different-minut-run]]

Time complexity O(R · C + k log k) hai aur extra space O(R · C + k) hai.

Aam galti: saare depot shuru me hi queue me daalna. Tab queue arrival minute ke kram me nahi rehti.

**Der wale source search me tab judte hain jab ghadi unke minute par pahunche.**
