## Samasya

**Jo nested list Python ki self-call limit se gehri hai, uska total kaise nikaalein?**

```text
Input                  Output
[ 10 [ 4 [ 1 ] ] 2 ]   9 3
```

1 wala dabba 4 se ghatta hai to 3 milta hai, aur wo 3 locker ke 10 + 2 se ghatta hai. Sabse gehra dabba level 3 par hai.

## Samasya samjho

- Sign har level par palatta hai, to level 3 ka number phir judta hai.
- Depth 20000 default recursion limit se bees guna hai.

> **Note:** `RecursionError` adhoori calls ki ginti se aata hai, items ki ginti se nahi.

## Hal tak pahuncho

### Example 1: chaar levels, har ek mein ek number

`[ 1 [ 2 [ 3 [ 4 ] ] ] ]` lo. Andar se: aakhri dabba 4, agla 3 - 4 = -1, phir 2 - (-1) = 3, aur locker 1 - 3 = -2. Level ke signs se bhi wahi jawab aata hai: 1 - 2 + 3 - 4 = -2.

**Kyun ye example?** isse dikhta hai ki value ko sirf har number ka level chahiye, calls ka order nahi.

### Brute force

Input text par level ke ek counter ke saath chalo aur odd even se jodo ya ghatao. Isme recursion nahi hai, par yeh sirf text par chalta hai; function ko list milti hai.

### Optimal

Ek list mein `(locker, 1)` daalo. Jab tak list khali na ho, ek pair nikaalo, uske level se depth update karo, level ke odd even se uske numbers jodo ya ghatao, aur har inner box `level + 1` ke saath daalo. Har dabba ek baar daala jaata hai, to kaam `O(items)` hai, aur list normal memory mein rehti hai, depth par koi limit nahi. `sys.setrecursionlimit` se limit 20000 se upar karna bhi chalta hai, par bahut gehri recursion kuch Python versions ko crash kar sakti hai.

## Code likho

Input padho, `open_locker` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(items) hai aur extra space O(items) hai.

Aam galti: sundar recursive function likhna aur use sirf chhote lockers par test karna.

**Jab depth hazaron tak ja sakti ho, stack khud sambhalo.**
