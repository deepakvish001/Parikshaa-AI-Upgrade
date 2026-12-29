Farida ek sheher ke museum ka coin room sambhalti hai. Uski nayi website par har wo coin card dikhna chahiye jo public hai, par pehli koshish mein kuch hi card dikhe. Card museum ke catalogue se aate hain, page dar page.

**`public_cards(client)` likho.** Ye har public card ka `no` list mein return karta hai, usi kram mein jismein catalogue deta hai.

- `client.page(n)` ek call karta hai aur page `n` lautata hai: cards ki list, jaise `{"no": "C-104", "title": "Copper half anna", "public": true}`.
- Pehla page `1` hai.
- Aakhri card ke baad page khaali list hota hai. Ant ki **sirf** yahi nishani hai: pages chhote bade ho sakte hain.

Card tabhi public hai jab `public` `true` ho. Field `false` ho, `null` ho ya ho hi nahi, to card ko abhi kisi ne allow nahi kiya, isliye use chhod do.

Har page ek hi baar, kram se maango, aur pehle khaali page ke baad ruk jao. Function ke aas paas ka program catalogue ban jaata hai, aur tumhara return kiya hua aur maange gaye page numbers print karta hai.
