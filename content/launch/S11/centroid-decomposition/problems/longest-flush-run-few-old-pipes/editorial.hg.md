## Samasya

**Zyada se zyada `k` purani pipes wala sabse lamba route dhoondho.**

```text
Input     Output
5 1       16
1 2 5 0
2 3 7 1
3 4 4 0
4 5 9 1
```

Chaaron pipes wale route me do purani pipes hain. Junction 4 par rukne se ek purani pipe rehti hai aur 16 metre milte hain.

## Samasya samjho

- Route matlab do junctions ke beech ka koi bhi simple raasta.
- `k` me sirf purani pipes ginti hain; nayi pipes free hain.
- Jawab metre me length hai, kam se kam 0.

> **Note:** Jis arm me pehle se `k` se zyada purani pipes hain, wo kisi achhe route ka hissa nahi ban sakta.

## Hal tak pahuncho

### Example 1: ek teen raaste wala junction

Junction 1 se teen arms hain: 6 m nayi, 9 m purani, aur 7 m purani, aur `k = 1`. Pehle arm 6 rakha. Arm 9 ek allowed purani pipe use kar leta hai, to wo sirf bina purani pipe wale arm se jud sakta hai: 9 + 6 = 15. Arm 7 bhi sirf arm 6 se judega: 13. Jawab 15 hai, 9 + 7 nahi.

**Kyun ye example?** Isse dikhta hai ki dono arms ek hi budget baantte hain.

### Brute force

Har junction se tree ghoomo aur budget ke andar wala sabse lamba route rakho. 40000 junctions par ye 1.6 billion steps hain.

### Optimal

Tree ka centroid pakdo. Har route ya to usse guzarta hai ya kisi ek branch ke andar hai. Guzarne wale routes ke liye branch dar branch chalo. Branch ke har junction ka arm length aur purani count `o` pata hai. Prefix maximum tree se pehle wala sabse lamba arm poochho jisme zyada se zyada `k - o` purani pipes hon. Poori branch poochhne ke baad uske arms daalo. Phir centroid hatao aur har branch me yahi karo.

## Code likho

Input padho, `longest_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-flush-run-few-old-pipe-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: branch ke arms poochhne se pehle hi daal dena, jisse ek hi pipe share karne wale do arms jud jaate hain.

**Budget baantne wale do hisse centroid par milte hain, aur prefix maximum saathi dhoondhta hai.**
