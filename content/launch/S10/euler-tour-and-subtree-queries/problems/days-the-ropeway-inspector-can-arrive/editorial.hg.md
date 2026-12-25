## Samasya

**Wo har din batao jab station v check ho sakta hai, jab branch ka kram azaad ho.**

```text
Input           Output
8 5             3 5 6 8
1 1 1 3 2 2 4
```

Station 1 aur 3, station 5 ke upar hain. Side branches me 3 aur 2 station hain. Extra ginti 0, 2, 3 ya 5 ho sakti hai, yaani din 3, 5, 6 aur 8.

## Samasya samjho

- Branch me ek baar ghuse to poori khatam hoti hai.
- v ki apni branch ke andar wali cheezein v ke baad aati hain aur matter nahi karti.
- Raaste ke stations ka aapsi kram tay hai.

> **Note:** Kram itne zyada hain ki try nahi ho sakte, par har side branch ke liye bas ek baat matter karti hai: v se pehle ya baad.

## Hal tak pahuncho

### Example 1: do barabar side branches

Base ki teen branches lo: 2 ki ek chain, 2 ki doosri chain, aur akela station v. Extra ginti 0, 2 ya 4 hai, to v din 2, 4 ya 6 par check hota hai. Din 3 sambhav nahi.

**Kyun ye example?** Barabar sizes har ek alag se chal sakni chahiye, aur kuch din namumkin rehte hain.

### Brute force

Pahunchne layak sums ki table rakho aur ek-ek side branch jodo. 100000 chhoti branches par 10 billion steps.

### Optimal

v se pehle uske ancestors aate hain, aur unse latakti kuch side branches. Side branch ek poora subtree hai, to wo dino ka ek lagataar hissa hai, poora v se pehle ya poora baad. Har faisla azaad hai. Isliye jawab depth + 1 aur side sizes ka koi subset sum hai. Ye sizes jodkar n se kam hain, to alag sizes karib 450 hi hain. Har size ki ginti ko 1, 2, 4 aur baaki me todo, aur har bundle ke liye bitset ek baar shift karo.

## Code likho

Input padho, `arrivalDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:days-the-ropeway-inspector-can-run]]

Time complexity O(n + n·sqrt(n)/64) hai aur extra space O(n) hai.

Aam galti: sirf v ke siblings dekhna, upar ki branches nahi.

**Jab poore blocks pehle ya baad rakhe ja sakte hain, to positions block sizes ke subset sum hain.**
