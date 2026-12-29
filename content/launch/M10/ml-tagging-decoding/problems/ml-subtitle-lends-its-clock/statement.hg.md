Likhi hui **script** ke har shabd ko speech model ke **heard** words se align karke start aur end time do. Heard words ke times seconds me hain par kuch galat hain; script ke shabd sahi hain par unke times nahi hain.

**Step 1: align.** $D(i, j)$ pehle $i$ script words ko pehle $j$ heard words se milane ka sabse kam cost hai. Barabar shabdon ka jodi 0, alag shabdon ki jodi 1, akela chhoda script word 1, akela chhoda heard word 1. To $D(i, 0) = i$ aur $D(0, j) = j$.

**Step 2: peeche chalo** $(m, n)$ se $(0, 0)$ tak. $(i, j)$ par in me se **pehla** move lo jo $D(i, j)$ ko samjhata hai:

1. script word $i$ ki heard word $j$ se **jodi**: $D(i, j) = D(i-1, j-1) + 0$ ya $+ 1$ (shabd barabar hon to 0); $(i-1, j-1)$ par jao;
2. script word $i$ **akela**: $D(i, j) = D(i-1, j) + 1$; $(i-1, j)$ par jao;
3. heard word $j$ akela: $(i, j-1)$ par jao.

**Step 3: times.** Jodi wala script word apne partner ka start aur end leta hai, chahe dono shabd alag hon. Lagaataar `k` akele script words apne aas paas ke gap ko `k` barabar hisson me, order me, baantte hain. Gap unse pehle ke sabse paas wale jodi wale script word ke partner ke end time se (koi na ho to 0) unke baad ke sabse paas wale jodi wale script word ke partner ke start time tak hai (koi na ho to `total`, film ki length).

**`lend_clock(script, heard, start, end, total)` likho.** Pehle do `m` aur `n` length ki strings ki lists hain, `start` aur `end` `n` length ke float arrays. $D(m, n)$ aur `m` length ke do float arrays return karo: har script word ka start aur end. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
