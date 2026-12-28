Har sawaal ko har rakhe hue vector se milana dheema hai. Ye section aisa graph banata hai jisme har point sirf thode links rakhta hai, phir bhi links par chalkar sahi kone tak jaldi pahunch jaate hain. Jaisa likha hai waisa banao.

### Setup

$n$ points hain, 0 se ginte hue, whole-number coordinates ke saath. $d(x, y)$ **seedhi** straight-line distance hai (square root ke saath). "Zyada paas" mein tie hamesha **chhote number** se tootta hai: barabar distance wale do points mein chhote number wala zyada paas hai.

Graph har point $p$ ke liye out-links ka set $N(p)$ rakhta hai: zyada se zyada $R$ points, $p$ khud kabhi nahi. $p$ se $j$ ka link hone ka matlab wapas ka link nahi hai.

### Method

**Search.** Sawaal $q$, start point $s$ aur list size $L$ diye hain: list mein pehle sirf $s$ hai. Baar baar, list ka wo point lo jo $q$ ke sabse paas hai aur abhi **khola** nahi gaya, use kholo, uske saare out-links list mein daalo (koi point do baar nahi), phir list ke sirf $q$ ke sabse paas wale $L$ points rakho. Jab list ka har point khul jaaye to ruko. Search list deti hai, sabse paas wala pehle, aur un sab points ka set jo usne khole, wo bhi jo baad mein list se gir gaye.

**Prune.** Point $p$, candidates ka set $C$ aur number $\alpha \ge 1$ diye hain: pehle abhi ka $N(p)$ $C$ mein jodo, $p$ ko $C$ se nikalo aur $N(p)$ khaali karo. Phir jab tak $C$ khaali nahi: $p$ ke sabse paas wale candidate $c$ ko $C$ se $N(p)$ mein le jao; agar $N(p)$ mein ab $R$ points hain to ruko; warna $C$ se har wo $x$ nikaal do jiske liye

$$\alpha \cdot d(c, x) \le d(p, x)$$

**Build.** Shuru mein point $i$ ke links $i+1, i+2, \dots, i+\min(R, n-1)$ hain, modulo $n$ ginte hue. Start $s$ wo point hai jiska sab points tak **squared** distances ka sum sabse chhota hai (tie par chhota number). Phir diye gaye order mein points par do pass karo: pehla pass $\alpha = 1$ leta hai, doosra diya hua $\alpha$. Pass ke har point $p$ ke liye:

1. $s$ se, list size $L$ ke saath, khud $p$ ko search karo.
2. Us search ke **khole hue** points ko candidates lekar $p$ ko prune karo.
3. Ab $N(p)$ ke har $j$ ke liye baari baari: agar $p$ $N(j)$ mein nahi hai to jodo. Agar tab $N(j)$ mein $R$ se zyada points hon, to $j$ ko turant prune karo, bina kisi aur candidate ke.

$\alpha$ `tenths` ke roop mein aata hai, ek whole number: $\alpha$ yaani `tenths` ko 10 se bhaag do. Tests mein pruning rule ki barabari sach mein aati hai, aur tab $x$ ko nikaalna hi hai.

### What is reported

Tumhare functions ke aas paas ka program start print karta hai; har pass ke liye poore graph ke links ki ginti aur start ke links; har sawaal ke liye khole hue points ki ginti aur list ke $k$ sabse paas wale points; aur ant mein inme se kitne asli $k$ sabse paas walon mein hain.

**Teen functions likho, har ek agle mein kaam aata hai:**

- `search(X, links, s, q, L)` list (numbers, sabse paas wala pehle) aur khole hue points return karta hai. `X` ka shape `(n, d)` hai, `q` ka shape `(d,)`, `links[i]` mein `i` ke out-links hain.
- `prune(X, links, p, cands, tenths, R)` `links[p]` ko badalta hai.
- `build(X, order, R, L, tenths)` `s` aur dono graphs return karta hai, pass 1 ke baad ka aur pass 2 ke baad ka.
