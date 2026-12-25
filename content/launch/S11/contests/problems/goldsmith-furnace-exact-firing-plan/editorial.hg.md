## Samasya

**Dinon ke theek k alag block chuno, lambai lo se hi, beech me kam se kam c din, aur sum sabse bada.**

```text
Input          Output
6 2 2 3 1      19
3 5 -2 4 6 1
```

Sample 1 me blocks `3 5` aur `4 6 1` ek thande din ke saath 19 dete hain.

## Samasya samjho

- Theek k daur chahiye, chahe nuksaan ho.
- lo se chhota ya hi se lamba daur allowed nahi.
- Thande din sirf do dauron ke beech chahiye.

> **Note:** Agar `k·lo + (k-1)·c`, `n` se bada ho to kuch fit nahi hota.

## Hal tak pahuncho

### Example 1: Chhota hafta

Din `2 -9 5 5`, k 2, lambai 1 se 2, c 1. Din 1 aur din 3 se 4 milkar 12 dete hain.

**Kyun ye example?** Kharab din hi thanda din ban jaata hai, isliye dono achhe hisse aa jaate hain.

### Brute force

Din guna daur ki table limit par `2.5 · 10^9` entries tak jaati hai.

### Optimal

Maan lo `f(k)` best sum hai. `k-1` aur `k+1` dauron wale do plan ko kaat kar jodne se `k` dauron wale do plan bante hain jinke starts aur ends wahi hain, isliye `f` concave hai. Har daur par daam `p` lagao. Ek pass, sambhav start dinon par window maximum ke saath, kisi bhi size ka best plan deta hai; barabar value me zyada daur rakho. Bada `p` kam daur deta hai. Sabse bada `p` lo jisme kam se kam `k` daur aayein, aur answer priced value plus `p·k` hai. Daam negative bhi ho sakta hai.

## Code likho

Input padho, `bestFirings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:goldsmith-furnace-exact-firing-run]]

Time complexity O(n log S), S the sum of |v| hai aur extra space O(n) hai.

Aam galti: `p·k` ki jagah mile hue dauron se `p` guna karke jodna.

**Ginti fix karni ho to uska daam lagao aur daam search karo.**
