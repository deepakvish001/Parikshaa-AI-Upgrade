## Samasya

**Ladne wale janwaron ko do yards me rakho aur sunny yard sabse bada banao.**

```text
Input   Output
8 6     3 4
1 2
1 3
1 4
5 6
6 7
7 5
```

Pehla group 3 sunny janwar deta hai, teen ki ring vet jaati hai, aur akela janwar 1 jodta hai.

## Samasya samjho

- Group ek connected component hai.
- Do sides tabhi banti hain jab group me odd length ki ring na ho.
- Alag groups ki sides alag alag chunte hain.

> **Note:** Bina ladai wala janwar ek ka group hai aur hamesha sunny hai.

## Hal tak pahuncho

### Example 1: ek star

Janwar 1, 2, 3 aur 4 se ladta hai. Ek side par 1 aur doosri par 3 janwar hain. 3 wali side sunny chuno.

**Kyun ye example?** Yahan pehle janwar ki side chhoti hai, to use bina soche chunna galat hai.

### Brute force

(janwar, side) ke labels saari ladaiyon par failaate raho jab tak kuch na badle. Lambi chain me hazaaron rounds lagte hain.

### Optimal

Har unvisited janwar ke group ko search karo, neighbours ko ulti side do aur dono sides gino. Barabar sides wali edge mile to yaad rakho par chalte raho. Aakhir me bada count sunny me, ya poora size vet me jodo.

## Code likho

Input padho, `splitYards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-two-yards-fighting-animals-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: pehle clash par ruk jaana aur group ka hissa unvisited chhodna.

**Har component alag solve karo; phir jawab jud jaate hain.**
