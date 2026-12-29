**Pata lagao ki Jaipur ke parcels Surat, yaani head office, ke bill par kyun hain, aur hamara server theek karo.** Tablets aur courier jaise hain waise rahenge.

Jaipur ka tablet Jaipur par set hai, par courier kehta hai: "Hume branch na bataya jaaye to head office bharta hai." Aur jab net slow tha, tablet ne khud phir try kiya aur ek gift ke liye do van aa gayi.

Counter aur courier ke beech hamara chhota server hai:

| Counter bhejta hai | Hum courier ko bhejte hain | |
|---|---|---|
| `POST /api/parcels` `{"to": "Meenal", "pin": "411004"}` | `POST /parcels` | `201` aur parcel |
| `GET /api/bill` | `GET /bill` | `{"surat": 0, "jaipur": 1, "kochi": 0}` |

**Rules**

1. Counter ke teen headers courier tak jaate hain: `X-Branch: jaipur`, `X-Fragile: yes` aur `Idempotency-Key`. Counter koi header na bheje to hum bhi nahi bhejte.
2. Wahi `Idempotency-Key` phir aaye to courier ke liye wahi parcel hai.
3. Apni `X-Api-Key` hum jodte hain. Counter ka koi aur header bahar nahi jaata, uski cookie to kabhi nahi.
4. Courier ka status, jawab aur `X-Parcels-Left` counter ko waise hi wapas milte hain.

`GET /courier/last-call` wo headers dikhata hai jo courier ko aakhri baar mile. Server `process.env.PORT` par sunta hai; package: `express`.
