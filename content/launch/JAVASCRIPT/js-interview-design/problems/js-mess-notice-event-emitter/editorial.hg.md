## Samasya

**Listeners ki list ko sahi se kaise call karein jab wahi list badal rahi ho?**

```text
Input           Output
2 6             yes
0               yes
0               1 1 poha
on 1 1 1        1 2 poha
once 1 1 2      done 2
emit 1 1 poha   1 1 dal
emit 1 1 dal    done 1
off 1 1 2       no
off 2 1 1       no
```

Sample 1 mein dono students `poha` sunte hain. Student 2 `once` se juda tha, isliye `dal` se pehle hat chuka hai, aur sirf student 1 call hota hai.

## Samasya samjho

- Shuru mein li gayi copy tay karti hai ki is emit mein kaun call ho sakta hai.
- Asli list tay karti hai ki unme se abhi kiski ijazat hai.

> **Note:** dobara juda listener ek nayi subscription hai.

## Hal tak pahuncho

### Example 1: beech mein chhodna

List mein `p`, `q`, `r` hain. `p` chalte waqt `q` ko hatata hai aur `z` jodta hai. Copy `p, q, r` hai. `q` ab asli list mein nahi, to wo chhoot jaata hai; `r` chalta hai; `z` copy mein nahi aur agli baari ka wait karta hai.

**Kyun ye example?** ek hi call mein dono rules dikh jaate hain.

### Brute force

Har emit par array copy karo aur har call se pehle asli array mein dhundo. Chhoti list par chalta hai, par sirf function se dhundna purani aur nayi subscription mein fark nahi kar sakta.

### Optimal

Har event ke liye function se ek naye record tak ka `Map` rakho. Map jodne ka order rakhta hai aur duplicate rokta hai. `emit` entries copy karta hai, aur har call se pehle map ke record ko copy wale se milata hai. `once` entry call se pehle delete hoti hai, to andar wala `emit` use dobara nahi chala sakta.

## Code likho

Ek `NoticeBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * s) hai aur extra space O(s) hai.

Aam galti: asli list par chalna, ya `once` listener ko call ke baad hatana.

**Pehle copy, phir record check, aur `once` ko call se pehle hatao.**
