`n` clients ki files us order me print karo jisse total waiting payment sabse kam ho. Minute `0` par `m` files hain. File `j` client `client[j]` ki hai aur `minutes[j]` minute leti hai. File beech me rok nahi sakte, par files **kisi bhi order** me print ho sakti hain.

Pehli file se pehle, aur har baar jab agli file pichhli wale client se alag client ki ho, machine ko paper badalne me `s` minute lagte hain.

Client tab finish hota hai jab uski **aakhri** file print ho jaaye. Shop client `i` ko minute `0` se tab tak har minute ke `rate[i]` rupaye deti hai, har minute ek hi baar, chahe usne kitni bhi files di hon.

**Shop ko kam se kam kitna total dena padega, aur clients kis order me finish honge.** Kai orders se wahi total aata hai to wo lo jo shuru se number dar number milane par sabse chhota ho.

Function `pressOrder(n, s, rate, client, minutes)` likho (Python aur C me: `press_order`).
