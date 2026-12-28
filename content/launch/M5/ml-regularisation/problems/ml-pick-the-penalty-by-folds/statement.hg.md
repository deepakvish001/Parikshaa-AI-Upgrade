Ek hostel warden mahine ka bijli bill kuch clues se guess karta hai, jaise bhare hue rooms, fans aur garam din. Uske paas penalties ki ek list hai aur use nahi pata ki kaunsi un mahinon par chalegi jo usne dekhe nahi. Isliye wo kuch mahine chhupata hai, baaki se seekhta hai, aur guess ko chhupe hisse par jaanchta hai.

Har mahina `K` **folds** mein se ek mein hai. Penalty $\lambda$ aur fold $k$ ke liye fold $k$ ke **bahar** ke saare mahinon se seekho: wo base $b$ aur weights $w$ nikalo jo ise sabse chhota karen (base par penalty nahi lagti):

$$\sum_{i \text{ not in } k} (y_i - b - x_i \cdot w)^2 + \lambda \|w\|^2$$

Yahan $x_i$ mein mahine $i$ ke clues hain, $y_i$ uska bill hai, aur $\|w\|^2$ weights ke squares ka sum hai.

Phir $E_k$ is model ki fold $k$ **ke** mahinon par mean squared galti hai. Is tarah ek penalty ke `K` numbers milte hain. Unka seedha mean $M(\lambda)$ hai, aur unka **standard error** ye hai:

$$S(\lambda) = \frac{1}{\sqrt{K}} \sqrt{\frac{1}{K - 1} \sum_{k=1}^{K} (E_k - M(\lambda))^2}$$

Ab do steps mein chuno:

1. **Best** penalty ka mean sabse chhota hota hai. Jin penalties ka mean sabse chhote se zyada se zyada `0.000001` upar hai, unmein se **sabse badi** penalty lo.
2. Means thode hilte rehte hain, isliye ek simple model bhi utna hi achha ho sakta hai. **Chuni hui** penalty wo sabse badi penalty hai jiske liye $M(\lambda) \le M(\text{best}) + S(\text{best}) + 0.000001$.

**`pick_penalty(X, y, fold, lams)` likho.** `X` ki shape `(n, d)` hai, `y` ki shape `(n,)`, `fold` mein har row ka fold number hai, 1 se `K` tak, aur `lams` mein `L` alag alag penalties **kisi bhi** kram mein hain. Shape `(L,)` ka array return karo jismein means `lams` ke kram mein hon, phir best penalty, uska standard error, aur chuni hui penalty. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
