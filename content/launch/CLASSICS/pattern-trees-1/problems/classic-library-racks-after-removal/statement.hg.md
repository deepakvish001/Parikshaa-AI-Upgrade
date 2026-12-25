Ek library apne `n` racks ko chart ki tarah banati hai. Rack `1` sabse upar hai. Har rack ke neeche zyada se zyada ek rack **left** me aur ek **right** me hai, aur `1` ke alawa har rack theek ek rack ke neeche latakta hai.

Librarian list `gone` ke `k` racks hata deta hai. Hata hua rack apne links ke saath gayab ho jaata hai, par uske neeche wale racks, unke neeche latki har cheez ke saath, bane rehte hain. To chart kai alag charts me toot sakta hai. Kisi chart ka **top** wo rack hai jo ab kisi rack ke neeche nahi latakta.

**Bache hue saare charts ke tops batao.** Unhe us order me likho jis order me asli chart ko aise padhne par milte hain: pehle rack, phir uska poora left, phir uska poora right.

Function `chartTops(n, left, right, gone)` likho (Python aur C me: `chart_tops`) jo tops isi order me lautaye.
