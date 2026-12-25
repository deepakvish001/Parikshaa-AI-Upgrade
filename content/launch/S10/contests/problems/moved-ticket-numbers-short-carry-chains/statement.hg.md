Ek IT helpdesk naye software par shift ho rahi hai. Har purana ticket number `x`, `x + k` ban jaata hai. Purana server ye jod columns me karta hai, aakhri digit se pehli ki taraf, waise hi jaise hum haath se karte hain. Koi column **carry** deta hai agar uske do digits aur andar aane wala carry milkar `10` ya zyada ho. Chhote number ke jo digits nahi hain wo zero maane jaate hain.

Agar **lagataar `c` se zyada columns** carry dein to server hang ho jaata hai. Ticket **safe** hai agar usme `k` jodne par aisi run kabhi nahi banti.

**`l` se `r` tak (dono shaamil) number wale safe tickets gino.**

Function `safeTickets(l, r, k, c)` likho (Python aur C me: `safe_tickets`) jo ye ginti lautaye.
