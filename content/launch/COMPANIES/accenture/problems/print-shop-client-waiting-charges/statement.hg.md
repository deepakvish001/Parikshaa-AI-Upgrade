Ek print shop me ek hi machine hai, aur minute `0` par `n` clients ki `m` files padi hain. File `j` client `client[j]` ki hai aur `minutes[j]` minute me print hoti hai. File ko beech me rok nahi sakte, par files **kisi bhi order** me print ho sakti hain.

Pehli file se pehle, aur har baar jab agli file pichhli file wale client se alag client ki ho, machine ko paper badalne me `s` minute lagte hain.

Client tab finish hota hai jab uski **aakhri** file print ho jaati hai. Shop client `i` ko minute `0` se uske finish hone tak har minute ke `rate[i]` rupaye deti hai. Har client ko har minute ek hi baar paise milte hain, chahe usne kitni bhi files di hon.

**Shop ko kam se kam kitna total dena padega, aur clients kis order me finish honge.** Agar clients ke kai orders se wahi sabse chhota total aata hai, to wo order lo jo shuru se number dar number milane par sabse chhota ho.

Function `pressOrder(n, s, rate, client, minutes)` likho (Python aur C me: `press_order`).
