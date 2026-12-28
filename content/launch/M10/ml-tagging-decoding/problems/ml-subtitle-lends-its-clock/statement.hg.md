Ek gaon ke drama club ne apna naatak film kiya hai aur uske paas likhi hui **script** hai. Ek speech model ne film suni hai: wo **heard** words ki list deta hai, kuch galat, aur har word ka start aur end time seconds mein. Script mein words sahi hain par time nahi. Subtitles ke liye har script word ko time do.

**Step 1: align karo.** $D(i, j)$ pehle $i$ script words ko pehle $j$ heard words se milane ki sabse kam cost hai. Barabar words ki jodi ki cost 0, alag words ki jodi ki cost 1, akele chhoote script word ki cost 1, akele chhoote heard word ki cost 1. Isliye $D(i, 0) = i$ aur $D(0, j) = j$.

**Step 2: wapas chalo** $(m, n)$ se $(0, 0)$ tak. $(i, j)$ par inmein se **pehla** kadam lo jo $D(i, j)$ ko samjhata hai:

1. script word $i$ aur heard word $j$ ki **jodi**: $D(i, j) = D(i-1, j-1) + 0$ ya $+ 1$ (words barabar hon to 0); $(i-1, j-1)$ par jao;
2. script word $i$ **akela**: $D(i, j) = D(i-1, j) + 1$; $(i-1, j)$ par jao;
3. heard word $j$ akela: $(i, j-1)$ par jao.

**Step 3: time.** Jodi wala script word apne saathi ka start aur end leta hai, chahe dono words alag hon. Lagataar `k` akele script words apne aas paas ka gap `k` barabar hisson mein, kram se, baant lete hain. Gap unse pehle ke sabse paas wale jodi wale script word ke saathi ke end time se (koi na ho to 0) unke baad ke sabse paas wale jodi wale script word ke saathi ke start time tak hai (koi na ho to `total`, film ki length).

**`lend_clock(script, heard, start, end, total)` likho.** Pehli do `m` aur `n` length ki strings ki lists hain, `start` aur `end` length `n` ke float arrays. $D(m, n)$ aur length `m` ke do float arrays return karo: har script word ka start aur end. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
