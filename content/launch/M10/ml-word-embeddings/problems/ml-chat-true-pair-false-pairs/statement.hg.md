Negative sampling wali skip-gram ka ek training step karo: har sahi (**centre**, **near**) shabd jodi ka score badhao aur uske liye nikaale gaye `k` **false** shabdon ke scores ghatao.

0 se numbered $V$ shabd hain. Table `A` ki row $a_i$ shabd $i$ centre ke roop me hai, table `C` ki row $c_i$ shabd $i$ padosi ke roop me. Dono tables $V \times d$ hain.

**1. Draw.** Shabd $i$ $m_i$ baar dikha. $m_i = 0$ wale shabd ka weight 0 hai, baaki ka weight $m_i^{p}$. Shabd ka share uska weight bhaag saare weights ka sum hai. Diye number $u$ ke liye shares ko shabdon ke order me jodo; draw hua shabd wo **pehla** hai **jiska running sum** $u$ **se bada hai**.

**2. Drop.** Jo false shabd apni jodi ke near shabd ke barabar hai, use ignore karo: wo loss ya kisi gradient me kuch nahi jodta. Uski jagah kuch aur draw nahi hota. Do baar draw hua false shabd do baar gina jaata hai.

**3. Loss.** $\sigma(x) = 1 / (1 + e^{-x})$ aur natural logs ke saath, rakhe false shabd $f$ wali jodi (centre $i$, near $j$) ka cost

$$\ell = -\ln \sigma(a_i \cdot c_j) - \sum_{f} \ln \sigma(-a_i \cdot c_f)$$

Loss $L$, $n$ jodiyon par $\ell$ ka **mean** hai.

**4. Step.** Dono tables ke liye $L$ ka gradient nikaalo, sab **purani** tables se. Ek hi shabd kai jodiyon me ho sakta hai; uske gradients jud jaate hain. Phir

$$A \leftarrow A - \eta \, \frac{\partial L}{\partial A} \qquad C \leftarrow C - \eta \, \frac{\partial L}{\partial C}$$

**`one_step(A, C, seen, p, centre, near, luck, rate)` likho.** `seen` me $V$ counts hain, `centre` aur `near` me $n$ word numbers, `luck` numbers $u$ ka $n \times k$ array hai, aur `rate` $\eta$ hai. Step se pehle ka loss, naya `A` aur naya `C` return karo. Inputs ko mat badalna. Scores size me 1000 tak ho sakte hain, phir bhi loss sahi hona chahiye.
