Ek special bus fans ko cricket match tak le jaati hai. Gate par ek machine har rider ke do flags text mein likhti hai: `ticket` (`1` agar ticket hai) aur `child` (`1` agar rider bachcha hai). Har flag `1` ya `0` hai.

**Function `gate_report(rows)` likho.** `rows` pairs `(ticket, child)` ki list hai, aur dono items strings hain. Teen cheezein return karo:

1. ticket wale riders ki ginti;
2. total fine: bina ticket bada `50` deta hai, bina ticket bachcha `20` deta hai;
3. har rider ke liye ek letter wali string, usi order mein: ticket wale ke liye `O`, bina ticket ke liye `X`.

Program flags padhta hai aur tumhara return print karta hai.
