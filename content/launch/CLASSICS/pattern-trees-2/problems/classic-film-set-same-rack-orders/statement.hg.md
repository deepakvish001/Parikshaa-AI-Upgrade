Same numbers ko insert karne ke doosre aise orders gino jinse wahi binary search tree banta hai. Har clip ka `1` se `n` tak ek alag scene number hai. Pehli clip top slot leti hai. Baad ki har clip top se shuru karke compare karti hai: chhota number left, bada right. Wo aage badhti hai jab tak khaali slot na mile, aur wahin ruk jaati hai.

Tumhe `order` milta hai, yaani scene numbers us kram me jisme wo insert hue.

**Unhi `n` clips ke aise doosre orders gino jinse bilkul wahi tree banta hai:** har clip usi slot me pahunche. `order` ko khud mat gino. Ginti bahut badi ho sakti hai, isliye use modulo `1000000007` (ek prime) lautao.

Function `otherOrders(n, order)` likho (Python aur C me: `other_orders`).
