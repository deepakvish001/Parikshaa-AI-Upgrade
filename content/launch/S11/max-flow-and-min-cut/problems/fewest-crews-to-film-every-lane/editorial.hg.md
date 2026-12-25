## Samasya

**Spot 1 se spot n tak sabse kam walks nikalo jisse har lane lo aur hi ke beech baar chali jaaye.**

```text
Input     Output
4 5       3
1 2 2 5
1 3 1 4
2 4 0 5
3 4 3 4
2 3 0 2
```

Lane 1 se 2 ko 2 crews aur lane 1 se 3 ko 1 chahiye, to spot 1 se kam se kam 3 nikalti hain. Teen kaafi hain, to jawab 3 hai.

## Samasya samjho

- Sirf har lane par crews ki ginti matter karti hai.
- 1 aur n ke alawa har spot par jitni crews aati hain utni nikalti hain.
- Lanes chhote spot se bade spot ki taraf jaati hain, to koi walk loop nahi bana sakti.

> **Note:** Loop nahi hain, isliye koi bhi balanced ginti 1 se n ki asli walks me bat sakti hai.

## Hal tak pahuncho

### Example 1: ek route par do zarooratein

Lanes 1-2 ko 5 chahiye, 2-3 free hai aur 3-4 ko 5. Laaparwah flow har zaroorat ke liye alag 5 crews bhej sakta hai. Wahi 5 crews teeno lanes chal sakti hain, to 5 kaafi hai.

**Kyun ye example?** Isse dikhta hai ki pehla sahi jawab flow wapas bhejkar behtar ho sakta hai.

### Brute force

Har lane par har ginti try karo aur balance check karo. 1000 lanes par ye namumkin hai.

### Optimal

Har lane par `lo` turant daal do. Ab kisi spot par crews zyada hain ya kam. Zyada aane wale spots ko source se aur baaki ko sink se jodo, har lane ko bachi capacity `hi - lo` do, aur n se 1 ki edge jodo. Agar maximum flow source ki saari edges bhar de, to limits poori ho sakti hain, aur n se 1 wali edge ka flow ek chalne wali crew ginti hai. Ab wo edge hatao aur bache graph me n se 1 ka maximum flow nikalo. Uski har unit bina limit tode ek crew hataati hai. Use ghatao.

## Code likho

Input padho, `fewestCrews` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-crews-to-film-every-lan-run]]

Time complexity two maximum flows hai aur extra space O(n + m) hai.

Aam galti: feasible flow ke baad ruk jaana. Wo har limit maanta hai par bahut si extra crews use kar sakta hai.

**Minimum flow matlab pehle feasible flow, phir ulta maximum flow.**
