## Samasya

**Har harbour sabse paas wali boat ko do aur har boat ke harbours gino.**

```text
Input   Output
7 5 2   2 4 1
1 2
2 3
3 4
4 5
6 2
5 1
```

Base 1 ko harbours 1, 2, 6 aur tie rule se 3 milte hain. Base 5 ko 5 aur 4, aur harbour 7 kata hua hai.

## Samasya samjho

- Doori routes ki ginti hai.
- Barabari me chhota base number jeetta hai, list ka order nahi.
- Counts list ke order me print hote hain.

> **Note:** Jin harbours tak kisi base se raasta nahi, unhe aakhir me gino.

## Hal tak pahuncho

### Example 1: chhoti line

Line 1-2-3-4 aur bases 4 aur 1 lo. Harbour 2, base 1 se ek ghanta; harbour 3, base 4 se ek ghanta. Har boat 2 harbours serve karti hai.

**Kyun ye example?** Isse dikhta hai ki dono searches ek hi speed se chalni chahiye.

### Brute force

Har base se search karo aur har harbour ka sabse accha pair rakho. 25000 bases par bahut dheema.

### Optimal

Bases sort karo, har ek ko apna owner banao aur sabko ek queue me daalo. Harbours order me nikalo; bina owner wale neighbour ko nikale hue harbour ka owner milta hai. Queue me paas wale pehle aate hain aur barabar doori par chhote owner pehle, to pehla claim hamesha sahi hai.

## Code likho

Input padho, `portsServed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sea-rescue-boats-nearest-port-run]]

Time complexity O(n + m + k log k) hai aur extra space O(n + m) hai.

Aam galti: bases ko diye order me daalna, jisse tie rule toot jaata hai.

**Bahut saare sources bas lambi starting queue wali ek search hai.**
