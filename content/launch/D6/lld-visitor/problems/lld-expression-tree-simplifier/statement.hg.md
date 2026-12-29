**`Rebuild`, `Replace` aur `Simplify` visitors likho**, jo purane expression se naya expression banate hain. Expression khud kabhi nahi badalta: ho sakta hai koi aur use istemal kar raha ho.

Expressions diye hue hain: `Num(value)`, `Var(name)`, `Add(left, right)` aur `Mul(left, right)`. `accept(visitor)` in mein se ek call karta hai, `visitNum`, `visitVar`, `visitAdd` ya `visitMul`, aur **wahi expression return karta hai jo visitor return kare**. `number()` `Num` ki value deta hai, aur baaki kismon ke liye `-1`. Koi value negative nahi hai.

- `Rebuild()` baaki dono ka base hai aur kuch nahi badalta. `visitNum` aur `visitVar` wahi node return karte hain jo unhe mila. `visitAdd` aur `visitMul` usi visitor ko `left` mein bhejte hain, phir `right` mein. Dono wahi objects hokar laute to wo **wahi node jo mila tha** return karte hain; warna usi kism ka naya node, dono results ke saath.
- `Replace(name, expr)` ek `Rebuild` hai jo us naam ke har `Var` ki jagah `expr` rakhta hai. Jo rakha gaya usme phir se search nahi hota.
- `Simplify()` ek `Rebuild` hai jo pehle dono sides par kaam karta hai, phir dekhta hai ki kya laut kar aaya:
  - do numbers ek `Num` ban jaate hain: unka sum ya product
  - jis sum mein ek side `0` ho, wo doosri side ban jaata hai
  - jis product mein ek side `0` ho, wo `Num(0)` ban jaata hai, aur ek side `1` ho to doosri side
  - baaki sab `Rebuild` jaisa. Kuch idhar udhar nahi hota, isliye `((x+2)+3)` waisa hi rehta hai.

Isliye jis expression mein replace ya simplify karne ko kuch nahi, wo wahi object hokar lautta hai.

Program ke paas apna visitor hai, `Raise`. Wo tumhare `Rebuild` ko extend karta hai aur sirf `visitNum` likhta hai, isliye `Rebuild` ko use har number tak le jaana hai.

`value`, `name`, `left` aur `right` Java aur C++ mein methods hain, Python aur JavaScript mein fields. Python mein methods `visit_num`, `visit_var`, `visit_add` aur `visit_mul` hain.
