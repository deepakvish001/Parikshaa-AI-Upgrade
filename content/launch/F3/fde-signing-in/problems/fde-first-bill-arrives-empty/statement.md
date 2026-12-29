Harpreet's accounting firm sends its clients' bills into their ledgers. Two complaints came this week. "On some mornings the first bill of the day is in the ledger, but there is nothing inside it." And: "One night your program signed in thousands of times, and our account was locked."

**Repair `send_bill(service, desk, bill)`.** The broken version is in the editor. It gets:

- `bill.open()`: opens the bill from its beginning and returns a reader.
- `service.post(token, reader)`: sends one bill. It reads the reader to its end, then answers `{"status": 201}` or another status. The service looks at the token only after it has read everything.
- `desk.token()`: the token we hold now. The service may have dropped it already.
- `desk.renew()`: signs in again. It returns the new token, and `desk.token()` gives this one from now on. When the client has taken back the permission, it returns `None`, and `desk.token()` still gives the old one.

What it must do:

- Post the bill once with the token we hold.
- After a `401`, sign in again **once** and post the **whole** bill once more with the new token. The second answer is final, even if it is `401` again.
- If the new sign-in gives `None`, do not post again. The result is `401`.
- Every other status is final at once. `403` says "we know you, but you may not": a new token does not help.
- Return the last status.

The program around it plays the service. It prints the statuses, what is in the ledger, and how often you posted and signed in.
