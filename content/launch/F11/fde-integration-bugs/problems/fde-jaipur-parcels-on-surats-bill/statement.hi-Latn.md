> **Kavita Rathore, Jaipur counter ki manager, ki taraf se**
>
> Courier ka December ka bill aa gaya. Jaipur par ek bhi parcel nahi, sab ke sab Surat par, yaani head office par! Par hamara tablet Jaipur par set hai, maine khud dekha. Courier ka desk kehta hai: "Hume branch na bataya jaaye to head office bharta hai."
>
> Aur Saturday ko net slow tha, tablet ne khud phir try kiya, aur ek gift ke liye do van aa gayi.

**Pata lagao kyun, aur theek karo.** Tablets aur courier jaise hain waise rahenge.

Dono ke beech hamara chhota server hai:

| Counter bhejta hai | Hum courier ko bhejte hain | |
|---|---|---|
| `POST /api/parcels` `{"to": "Meenal", "pin": "411004"}` | `POST /parcels` | `201` aur parcel |
| `GET /api/bill` | `GET /bill` | `{"surat": 0, "jaipur": 1, "kochi": 0}` |

- Counter apne headers me teen baatein keh sakta hai jo courier tak jaati hain: `X-Branch: jaipur`, `X-Fragile: yes` aur `Idempotency-Key`. Jo wo nahi kehta, wo hum bhi nahi kehte.
- Wahi `Idempotency-Key` phir aaye to courier ke liye wahi parcel hai.
- Apni `X-Api-Key` hum jodte hain. Counter ke headers me se aur kuch bahar nahi jaata: uski cookie hamari baat hai.
- Courier ka status, jawab aur `X-Parcels-Left` counter ko waise hi wapas milte hain.

Dekhne ke liye: `GET /courier/last-call` wo headers dikhata hai jo courier ko aakhri baar mile. Server `process.env.PORT` par sunta hai; package: `express`.
