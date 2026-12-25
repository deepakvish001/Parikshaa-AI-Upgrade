## Samasya

**Do alag runners ki sabse tez ordered team dhundo, aur mark ke andar wali teams gino.**

```text
Input      Output
1          23 0 2 4
3 27
10 12 11
17 15 13
```

Runner 0 pehle aur runner 2 baad mein `10 + 13 = 23` leta hai, diagonal ke bahar sabse chhota. Diagonal hata kar `25`, `23`, `25` aur `26` wali chaar teams `27` ya usse kam hain.

## Samasya samjho

- Pair ordered hai: `i` phir `j`, aur `j` phir `i`, do alag teams hain jinke time alag hain.
- Ek runner dono leg nahi le sakta, chahe wahi sabse tez ho.

> **Note:** tie sabse chhote `i`, phir `j` se tootta hai, yaani row order.

## Hal tak pahuncho

### Example 1: ek star runner

`first = 1 7` aur `second = 2 8` lo. Table `3 9` aur `9 15` hai. Diagonal ke cells `3` aur `15` ek hi runner do baar hain. Bache `9` aur `9`, to answer `9` hai, `i = 0`, `j = 1`.

**Kyun ye example?** table ka sabse chhota cell legal team tha hi nahi.

### Brute force

Saare `i` aur `j` par do loops, `i == j` chhod kar. Sahi hai, par `n = 600` par ek squad mein 360000 Python steps.

### Optimal

Do input wale har ufunc ke paas `outer` hai, jo use har pair par lagata hai. To `np.add.outer` poori table deta hai. Diagonal par bahut badi value likho; phir `argmin` row order mein pehla sabse chhota cell deta hai, jo tie rule hi hai, aur `n` se `divmod` use `i` aur `j` banata hai. Badi value har mark se upar hai, to `table <= mark` ginne mein aur kuch nahi karna.

## Code likho

Input padho, `relay_pair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * n) hai aur extra space O(n * n) hai.

Aam galti: table ka sirf ek triangle dekhna, jaise pair ka order hi na ho.

**`outer` saare pairs ki table banata hai; phir wo pairs hatao jo kahani mana karti hai.**
