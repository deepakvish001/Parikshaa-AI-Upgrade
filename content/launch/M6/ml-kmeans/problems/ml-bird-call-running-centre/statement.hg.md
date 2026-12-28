Jungle mein laga microphone pakshiyon ki aawaazein chhote batches mein bhejta hai. Har aawaaz `d` numbers ki ek row hai. Ek chhota device `k` typical aawaazein rakhta hai, yaani **centres**, aur har batch se unhe behtar karta hai. Wo purani aawaazein store nahi kar sakta.

Device har centre $j$ ke liye ek count $m_j$ bhi rakhta hai, ki usne ab tak kitni aawaazein li hain. Saare counts `0` se shuru hote hain aur **kabhi wapas zero nahi hote**. Aawaazein diye hue kram mein aati hain, ek baar mein `batch`; aakhri batch chhota ho sakta hai. Har batch ke liye do steps hote hain:

1. Centres jaise batch se **pehle** the, unhi ke saath batch ki har aawaaz sabse chhote squared distance wale centre ko do. Tie ho to sabse chhota centre number lo.
2. Batch ki aawaazein kram se lo. Jo aawaaz $x$ centre $j$ ko mili, uske liye pehle $m_j$ mein 1 jodo, phir centre ko khiskao:

$$c_j \leftarrow c_j + \frac{1}{m_j} (x - c_j)$$

**`running_centres(calls, start, batch)` likho.** `calls` float array hai, shape `(n, d)`, aur `start` float array hai, shape `(k, d)`, jisme pehle centres hain. Aakhri centres, shape `(k, d)`, aur `k` aakhri counts return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
