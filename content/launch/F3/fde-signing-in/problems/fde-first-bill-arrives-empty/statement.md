Repair the function that sends one bill to a client's ledger and signs in again when the token is refused.

An accounting firm got two complaints. "On some mornings the first bill of the day is in the ledger, but there is nothing inside it." And: "One night your program signed in thousands of times, and our account was locked."

**Repair `send_bill(service, desk, bill)`.** The broken version is in the editor. It gets:

- `bill.open()`: opens the bill from its beginning and returns a reader.
- `service.post(token, reader)`: sends one bill. It reads the reader to its end, then answers `{"status": 201}` or another status. It looks at the token only after it has read everything.
- `desk.token()`: the token we hold now. The service may have dropped it already.
- `desk.renew()`: signs in again and returns the new token, which `desk.token()` gives from now on. If the client has taken back the permission, it returns `None`, and `desk.token()` still gives the old one.

The rules:

1. Post the bill once with the token we hold.
2. After a `401`, sign in again **once** and post the **whole** bill once more with the new token. The second answer is final, even if it is `401` again.
3. If the new sign-in gives `None`, do not post again. The result is `401`.
4. Every other status is final at once, `403` too: a new token does not help there.

**Return the last status.**
