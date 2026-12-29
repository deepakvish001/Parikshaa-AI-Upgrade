Ek API jo page dar page cards deti hai, usse saare public cards ke numbers jama karo.

Museum ki nayi website par har wo coin card dikhna chahiye jo public hai. Pehli koshish mein kuch hi card dikhe.

**`public_cards(client)` likho.**

- `client.page(n)` ek call karta hai aur page `n` lautata hai: cards ki list, jaise `{"no": "C-104", "title": "Copper half anna", "public": true}`.
- Pehla page `1` hai.
- Aakhri card ke baad page khaali list hota hai. Ant ki **sirf** yahi nishani hai: pages chhote bade ho sakte hain.

Card tabhi public hai jab `public` `true` ho. Field `false` ho, `null` ho ya ho hi nahi, to card chhod do: use abhi kisi ne allow nahi kiya.

Har page ek hi baar, kram se maango, aur pehle khaali page ke baad ruk jao.

**Har public card ke `no` ki list return karo**, usi kram mein jismein catalogue deta hai.
