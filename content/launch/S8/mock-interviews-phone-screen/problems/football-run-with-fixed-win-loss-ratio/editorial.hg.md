## Samasya

**Matches ka wo sabse lamba daur batao jiski jeet aur haar `p : q` me hain.**

```text
Input    Output
6 2 1    4
LWDWLL
```

Anupaat 2 : 1 me jeet ki keemat 1 aur haar ki minus 2 hai. Totals 0, -2, -1, -1, 0, -2, -4 hain. Total 0 match 4 ke baad lautta hai aur -2 match 5 ke baad, dono se length 4 aur 4.

## Samasya samjho

- Sirf lagataar matches daur banate hain.
- Draws kisi ginti ko nahi badalte, par length me jud te hain.
- Jeet wala aur bina haar wala daur kabhi balanced nahi.

> **Note:** Anupaat multiply karke check hota hai, to division ya fraction nahi chahiye.

## Hal tak pahuncho

### Example 1: teen jeet par ek haar

`p = 3`, `q = 1` aur `DWLWW` lo. Jeet 1 jodti hai aur haar 3 ghataati hai. Totals 0, 0, 1, -2, -1, 0. Total 0 position 0 par pehli baar aur position 5 par phir hai, to saare 5 matches balanced hain.

**Kyun ye example?** Shuru wala draw bhi length me ginta hai.

### Brute force

Har match se shuru karke badhao aur jeet-haar gino. 100000 matches par karib 5 billion steps.

### Optimal

`wins × q - losses × p` zero hona chahiye. To jeet ko `q` aur haar ko `-p` value do: daur tab balanced hai jab values ka jod zero ho. Daur ka jod do running totals ka antar hai, to humein do barabar totals chahiye jo sabse door hon. Har total ki sirf pehli position rakho aur baad wale har total ko usse milaao. Total 10^10 tak ja sakta hai, to 64 bit chahiye.

## Code likho

Input padho, `longestSpell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:football-run-with-fixed-win-lo-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: total `int` me rakhna. Wo ghoom kar jhoothe match dikhata hai.

**Anupaat ko weights banao, aur barabari ko zero sum.**
