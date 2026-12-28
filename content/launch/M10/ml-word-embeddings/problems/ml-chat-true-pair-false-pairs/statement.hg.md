Ek chat app word vectors seekhta hai. Uski chats se sachchi jodiyan aati hain: ek **centre** word aur ek word jo uske **near** dikha. Har sachchi jodi ke liye hum `k` **false** words bhi nikaalte hain. Ek training step ko sachchi jodi ka score badhana hai aur false words ke score ghatane hain.

$V$ words hain, 0 se ginti. Table `A` ki row $a_i$ word $i$ hai jab wo centre ho, table `C` ki row $c_i$ word $i$ hai jab wo padosi ho. Dono tables $V \times d$ hain.

**1. Nikaalo.** Word $i$ $m_i$ baar dikha. Jis word ka $m_i = 0$ hai uska weight 0 hai, baaki har word ka weight $m_i^{p}$ hai. Word ka share uska weight bhaag saare weights ka sum hai. Diye gaye number $u$ ke liye shares ko words ke kram mein jodo; nikla hua word **pehla wo hai jiska running sum** $u$ **se bada ho**.

**2. Chhodo.** Jo false word apni hi jodi ke near word ke barabar ho, use chhod do: wo loss ya kisi gradient mein kuch nahi jodta. Uski jagah kuch nahi nikaala jaata. Do baar nikla false word do baar gina jaata hai.

**3. Loss.** $\sigma(x) = 1 / (1 + e^{-x})$ aur natural log ke saath, jodi (centre $i$, near $j$) ka kharch, jab bache hue false words $f$ hon:

$$\ell = -\ln \sigma(a_i \cdot c_j) - \sum_{f} \ln \sigma(-a_i \cdot c_f)$$

Loss $L$ $n$ jodiyon par $\ell$ ka **mean** hai.

**4. Step.** Dono tables ke liye $L$ ka gradient nikaalo, sab **purani** tables se. Ek hi word kai jodiyon mein ho sakta hai; uske gradients jud jaate hain. Phir

$$A \leftarrow A - \eta \, \frac{\partial L}{\partial A} \qquad C \leftarrow C - \eta \, \frac{\partial L}{\partial C}$$

**`one_step(A, C, seen, p, centre, near, luck, rate)` likho.** `seen` mein $V$ ginti hain, `centre` aur `near` mein $n$ word numbers hain, `luck` numbers $u$ ka $n \times k$ array hai, aur `rate` $\eta$ hai. Step se pehle ka loss, nayi `A` aur nayi `C` return karo. Inputs ko mat badalna. Score ka size 1000 tak ho sakta hai, aur loss tab bhi sahi hona chahiye.
