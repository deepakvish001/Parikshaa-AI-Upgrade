## Samasya

**Insaan aur kitni bhi gehri team ek hi raise lein, ya sabko mile ya kisi ko nahi.**

```text
Input                 Output
10                    yes
team shop 1000        yes
person asha 300 500   550
person ravi 250 400   55
add asha shop         yes
add ravi shop         605
cost shop             330
more shop 10
raise shop 10
cost shop
cost asha
```

Raise ka kharcha 30 aur 25 rupaye hai. 550 + 55 budget 1000 mein aata hai, dono log maan jaate hain, isliye dono ko milta hai aur team ka kharcha 605 ho jaata hai.

## Samasya samjho

- `raiseCost` aur `canRaise` sawaal hain. Unse kisi ki pay nahi badalni chahiye.
- Round karna har insaan ka apna kaam hai, isliye team jawab jodti hai aur percent se khud hisaab nahi karti.
- Koi unit aise niyam se mana kar sakti hai jo team ne kabhi suna nahi.

> **Note:** Ye Composite pattern hai jisme sirf sawaal nahi, badlaav bhi hai. Badlaav se pehle poochhna zaroori hai.

## Hal tak pahuncho

### Example 1: ek chhoti workshop

330 ke budget mein do log hain, 100 aur 200 par, doosre ka most 205 hai. 10 % ke liye budget bilkul poora hai: 330. Doosre ko 220 chahiye hote aur wo mana karta hai. Kisi ko kuch nahi milta, aur kharcha ab bhi 300 hai.

**Kyun ye example?** Budget ne haan kaha aur ek insaan ne na. Dono se poochhna zaroori hai.

### Brute force

Team par chalo, har ek ko raise do aur pehle no par ruk jao. Usse pehle walon ki pay badh chuki hai. Wapas lena mushkil hai, kyunki neeche round hone ke baad purani pay phir se nikal nahi sakti.

### Optimal

Poochhna aur dena ek hi interface ke do methods mein rakho. Team raise tab le sakti hai jab uska apna budget maane aur har unit haan kahe; andar wali team apne logon se isi tarah poochti hai. Uske baad hi wo `giveRaise` aage deti hai, aur ab koi mana nahi kar sakta.

```text
              «interface»
                 Unit <------------------+
  cost, raiseCost, canRaise, giveRaise   | 0..*
       ^           ^           ^         |
       |           |           |         |
    Person        Team      Agency (the program's)
   pay, most     budget                  |
                   |                     |
                   +---- add(unit) ------+
```

## Code likho

Ek `Team` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) for a raise hai aur extra space O(n) hai.

Aam galti: Sirf team ka apna budget dekhna aur seedha dene lagna. Apni limit par khada pehla insaan team ko aadha badla hua chhod deta hai.

**Pehle poore tree se poochho, badlo uske baad.**
