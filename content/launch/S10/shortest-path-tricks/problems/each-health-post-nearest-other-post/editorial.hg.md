## Samasya

**Har health post ke liye sabse nazdeeki doosri post ki doori nikalo.**

```text
Input    Output
6 6 3    9 2 2
1 4 6
1 2 2
2 3 3
3 4 4
4 5 1
5 6 1
3 6 20
```

Sadkein 1-2, 2-3, 3-4 gaon 1 se gaon 4 tak 9 lamba raasta banati hain. Gaon 4 aur 6, gaon 5 se hokar 2 door hain.

## Samasya samjho

- Jawab posts ke order me aate hain.
- Raasta doosri posts se guzar sakta hai.
- `-1` ka matlab hai ki usi connected hisse me koi aur post nahi.

> **Note:** Lambaiyan positive hain, isliye har post apne gaon ki maalik hai.

## Hal tak pahuncho

### Example 1: teen posts wali line

Gaon 1 se 5 ek line me, posts 1, 3, 5 par aur sadak lambai 4, 2, 7, 1. Beech wali post pehli se 6 aur aakhri se 8 door hai. To values 6, 6 aur 8 hain.

**Kyun ye example?** Aakhri post ki sabse nazdeeki beech wali hai, jabki beech wali pehli ko chunti hai.

### Brute force

Har post se ek Dijkstra. Jab hazaaron posts ek lambi line se latki hon, to wahi gaon hazaaron baar chale jaate hain.

### Optimal

Ek Dijkstra saari posts ko doori 0 par rakhkar shuru karo, aur har gaon us gaon ka owner le jo use behtar kare. Post s se uski sabse nazdeeki doosri post ka shortest raasta lo. Us par chalo: kisi sadak par owner s se kisi doosri post t me badalta hai. Region doori se s se us sadak tak aur phir t tak jaana us raaste se lamba nahi. Isliye border sadkon par `d[u] + w + d[v]` ka minimum har post ke liye exact hai.

## Code likho

Input padho, `nearestPost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:each-health-post-nearest-other-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: maan lena ki regions ke joda ke liye pehli mili value kaafi hai, ya sirf ek taraf update karna.

**Sabse nazdeeki doosra source hamesha apne region ke border ke paar milta hai.**
