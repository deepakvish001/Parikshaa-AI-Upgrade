`n` fields ek seedhi dhalaan wali sadak par hain. Field `i` pahadi ki choti se `x[i]` metre neeche hai, aur list me `x[i]` strictly badhta hai. Field `i` ko apne `w[i]` alag hoses chahiye.

Tumhe **theek `k` kuen (wells)** khodne hain. Kua sirf kisi field ke bagal me khud sakta hai; field `i` ke bagal me khodne ka kharcha `d[i]` hai. Pani sirf **neeche ki taraf** behta hai: kisi field ke hoses ek aise well se shuru hone chahiye jo usi jagah ya upar ho (list me pehle wala ya wahi field). Har hose ka kharcha `1` per metre hai, aur hoses kabhi share nahi hote.

**Khudai aur hoses ka sabse chhota total kharcha nikaalo.**

Function `cheapestWells(n, k, x, w, d)` likho (Python aur C me: `cheapest_wells`) jo ye kharcha lautaye.
