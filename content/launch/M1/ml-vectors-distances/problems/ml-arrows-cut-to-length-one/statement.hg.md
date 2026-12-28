Ek photo lab har print ko `d` numbers se batati hai, har ink ka ek: wo ink saade grey se kitni upar (positive) ya neeche (negative) gayi. Ek hi photo ke halke aur gehre print ka **mix** same hota hai, bas ek ke numbers doosre ke numbers ke kuch guna hote hain.

Print ko ek teer $x$ samjho jo zero se shuru hota hai. Sirf mix compare karne ke liye har teer ko kaat kar ya kheench kar lambai 1 ka karo aur direction wahi rakho. Aise teer ko **unit vector** kehte hain:

$$\|x\| = \sqrt{x_1^2 + x_2^2 + \ldots + x_d^2} \qquad u = \frac{x}{\|x\|}$$

Yahan $\|x\|$ teer $x$ ki lambai hai, $x_j$ ink $j$ ka number hai, aur $u$ is print ka jawab hai.

Saada grey print poora zero hota hai. Uski koi direction nahi, isliye uski row **poori zero hi rehti hai**. Teer kitna bhi chhota ho, agar wo poora zero nahi hai to uski lambai 1 honi chahiye.

**`cut_to_one(prints)` likho.** `prints` 2-D float array hai jisme `n` rows aur `d` columns hain, **har row mein ek print**. Usi shape ka array return karo jisme har row ki lambai 1 ho. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
