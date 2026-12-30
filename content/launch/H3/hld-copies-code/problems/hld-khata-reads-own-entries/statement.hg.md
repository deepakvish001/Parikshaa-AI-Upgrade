**Ek class `Router` likho jo khata app ke har read ke liye server chune, taaki dukaan ko apni likhi hui udhaar entries hamesha dikhein.**

Saari entries primary par jaati hain, jo unhe 1, 2, 3 aur aage number deta hai. Ginti saari dukaanon ki ek hi hai. Replicas ke number 1 se `n` tak hain; wo entries usi kram me copy karte hain, har ek apne lag ke saath.

Program ek `Router(n, quiet)` banata hai aur teen methods call karta hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata.

- `wrote(shop, number)`: primary ne `shop` ki entry le li aur use ye number diya. Kuch mat lautao.
- `report(now, replica, number)`: replica ka message aata hai. Wo kehta hai: "Mere paas `number` tak ki saari entries hain." Message der se aa sakta hai, isliye bade number ke baad chhota number bhi aa sakta hai. Replica apni entries kabhi khota nahi. Kuch mat lautao.
- `read(now, shop)`: jo replica jawab dega uska number lautao, ya primary ke liye `0`.

Replica kisi read ke liye **fit** hai jab dono baatein sach hon:

- Usne ab tak jo sabse bada number bataya hai, wo is dukaan ki aakhri entry ke number ke barabar ya usse bada hai. Jis dukaan ne kuch nahi likha, uska number 0 maano.
- Uska aakhri message, number jo bhi ho, `quiet` seconds ya usse kam pehle aaya tha. Jis replica ne kabhi message nahi bheja, wo fit nahi hai.

Fit replicas me se wo lautao jise tumne ab tak sabse kam baar lautaya hai; barabari par sabse chhota replica number. `0` tabhi lautao jab koi replica fit na ho.

**Java, C++ aur JavaScript me.**

- Teeno languages me `shop` string hai, aur `now`, `replica` aur `number` whole numbers hain. `read` bhi whole number lautata hai, aur `0` ka matlab primary hai.
