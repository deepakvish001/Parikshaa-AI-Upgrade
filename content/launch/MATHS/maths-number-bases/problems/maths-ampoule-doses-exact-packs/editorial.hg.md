## Samasya

**L se R ke beech wo doses gino jinhe theek k ampoules chahiye, jab saath wale sizes kabhi ek saath use nahi hote.**

```text
Input    Output
2        5
1 10 2   1
1 12 3
```

10 tak do-ampoule doses 3+1, 5+1, 5+2, 8+1 aur 8+2 hain, to pehla jawab 5 hai. 12 tak sirf 8+3+1 teen use karta hai.

## Samasya samjho

- Sizes 1, 2, 3, 5, 8, 13 aur aage hain.
- Har dose ka ek hi allowed set hai, isliye sets ginna doses ginna hai.
- `L` aur `R` 10^15 tak ho sakte hain, lagbhag 72 sizes.

> **Note:** L se R ka jawab, R tak ki ginti minus L - 1 tak ki ginti hai.

## Hal tak pahuncho

### Example 1: 7 tak do ampoules wali doses

N = 7 aur k = 2 ke liye sabse bada size 5 hai. 5 chhodne par 1, 2, 3 se do picks: sirf 3+1. 5 lene par 2 millilitre aur ek pick bachta hai: 5+1, aur phir khud 5+2. Ginti 3 hai.

**Kyun ye example?** Isme dono tarah ki doses dikhti hain: jo N ka size chhodti hain aur jo rakhti hain.

### Brute force

L se R tak har dose ko ek-ek karke sizes me todo. Range me 10^15 doses ho sakti hain, ye khatam nahi hoga.

### Optimal

Sizes ko upar se digits ki tarah padho. Maano N size number i use karta hai. Jo dose i ke upar N jaisi hai aur size i chhodti hai wo N se chhoti hai, aur uske baaki parts sizes 0 se i-1 ke koi bhi picks hain jisme do padosi na hon. Wo ginti ways[i][need] = ways[i-1][need] + ways[i-2][need-1] hai: pehla term aakhri size chhodta hai, doosra use leta hai. Phir size i lo, need ek ghatao aur do size neeche kudo. Agar need 0 ho jaaye, to liya hua set khud ek aur dose hai.

## Code likho

Input padho, `countDoses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-ampoule-doses-exact-pack-run]]

Time complexity O(t · log R) hai aur extra space O(log^2 R) hai.

Aam galti: Use tabhi ginna jab N ka kuch bacha na ho. Liya hua set tab bhi ek valid chhoti dose hai.

**N tak ke numbers ginne ke liye uske digits chalo aur har neeche jaane par saare completions gino.**
